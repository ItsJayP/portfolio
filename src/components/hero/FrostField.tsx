"use client";

import { useEffect, useRef, type RefObject } from "react";
import { vertex, fragment } from "./frost.glsl";

export type FrostControls = {
  /** 0 → 1, written by the hero's ScrollTrigger. */
  scroll: number;
  /** 0 → 1, tweened by the hero when the intro finishes. */
  intro: number;
};

type Props = {
  controls: RefObject<FrostControls>;
  reducedMotion: boolean;
  onReady?: () => void;
  onFail?: () => void;
};

const TRAIL_SIZE = 256;
const hexToRgb = (hex: string) => {
  const n = parseInt(hex.trim().replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

/**
 * Raw WebGL fullscreen shader — no three.js needed for a single quad (saves ~130 KB).
 *
 * Performance budget, enforced in code:
 *  - Internal resolution capped at 1.5× DPR (crisp 1px contours without 4K-retina cost).
 *  - Adaptive quality: if the first ~90 frames average > 20 ms, render scale drops (down to 0.5×).
 *  - Paused when off-screen (IntersectionObserver) or when the tab is hidden.
 *  - Reduced motion: one static frame, no loop, no trail.
 */
export default function FrostField({ controls, reducedMotion, onReady, onFail }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    // A context can already be lost (GPU reset, too many contexts) — fall back instead of failing later.
    if (!gl || gl.isContextLost()) {
      onFail?.();
      return;
    }
    // fwidth() (for 1px antialiased contour lines) needs this in WebGL1. Supported almost everywhere.
    if (!gl.getExtension("OES_standard_derivatives")) {
      onFail?.();
      return;
    }

    // ---------- Program ----------
    // Compile + link without querying status straight away: those queries force the main thread
    // to wait for the GPU driver. With KHR_parallel_shader_compile we poll each frame instead.
    const mk = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const vs = mk(gl.VERTEX_SHADER, vertex);
    const fs = mk(gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    const parallel = gl.getExtension("KHR_parallel_shader_compile");

    let disposed = false;
    // Until setup finishes, cleanup only frees the program (covers unmount mid-compile).
    // Never call WEBGL_lose_context here: in dev, React Strict Mode remounts on the *same* <canvas>,
    // and a deliberately lost context can't be revived — the remount would get a dead context.
    let cleanup = () => {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
    const whenLinked = (cb: () => void) => {
      if (disposed) return;
      if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        requestAnimationFrame(() => whenLinked(cb));
        return;
      }
      cb();
    };

    whenLinked(() => {
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        if (!gl.isContextLost()) {
          console.warn(
            "[FrostField] shader link failed:",
            gl.getProgramInfoLog(program) || gl.getShaderInfoLog(fs) || gl.getShaderInfoLog(vs) || "(no log)",
          );
        }
        onFail?.();
        return;
      }
      gl.useProgram(program);

      // One oversized triangle covers the screen (cheaper than a 2-triangle quad: no diagonal seam).
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(program, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const u = (name: string) => gl.getUniformLocation(program, name);
      const uRes = u("uRes");
      const uTime = u("uTime");
      const uScroll = u("uScroll");
      const uIntro = u("uIntro");
      const css = getComputedStyle(document.documentElement);
      gl.uniform3fv(u("uInk"), hexToRgb(css.getPropertyValue("--ink") || "#0a0c0f"));
      gl.uniform3fv(u("uFrost"), hexToRgb(css.getPropertyValue("--frost") || "#e6ecf1"));
      gl.uniform3fv(u("uHeat"), hexToRgb(css.getPropertyValue("--heat") || "#ff4d1f"));

      // ---------- Trail texture: a tiny 2D canvas we paint into, then upload ----------
      const trail = document.createElement("canvas");
      trail.width = trail.height = TRAIL_SIZE;
      const ctx = trail.getContext("2d")!;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, TRAIL_SIZE, TRAIL_SIZE);

      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); // canvas y-down → texture y-up
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trail);
      gl.uniform1i(u("uTrail"), 0);

      // ---------- Sizing + adaptive quality ----------
      let quality = 1;
      let aspect = 1;
      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * quality; // thin lines need some retina
        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
        aspect = rect.width / Math.max(1, rect.height);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uRes, canvas.width, canvas.height);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);

      // ---------- Pointer → trail ----------
      let last: { x: number; y: number } | null = null;
      let lastInput = -1e9;
      const stamp = (x: number, y: number, r: number, a: number) => {
        // Positions are 0..1; draw an ellipse so the melt is round on screen regardless of aspect.
        ctx.save();
        ctx.translate(x * TRAIL_SIZE, y * TRAIL_SIZE);
        ctx.scale(1, aspect);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, `rgba(255,255,255,${a})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      const paintTo = (x: number, y: number, r = 20, a = 0.22) => {
        if (last) {
          const dx = x - last.x;
          const dy = y - last.y;
          const steps = Math.min(24, Math.ceil(Math.hypot(dx * TRAIL_SIZE, dy * TRAIL_SIZE) / (r * 0.35)));
          for (let i = 1; i <= steps; i++) stamp(last.x + (dx * i) / steps, last.y + (dy * i) / steps, r, a);
        } else stamp(x, y, r, a);
        last = { x, y };
      };
      const toLocal = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const p = toLocal(e);
        if (p.y < 0 || p.y > 1) {
          last = null;
          return;
        }
        lastInput = performance.now();
        paintTo(p.x, p.y);
      };
      const onDown = (e: PointerEvent) => {
        // Touch: a tap melts a larger spot (mobile's own interaction).
        const p = toLocal(e);
        if (p.y < 0 || p.y > 1) return;
        lastInput = performance.now();
        last = null;
        stamp(p.x, p.y, 42, 0.6);
      };

      // ---------- Loop ----------
      let raf = 0;
      let visible = true;
      let running = false;
      const start = performance.now();
      let prev = start;
      let frames = 0;
      let slowTime = 0;

      const render = (now: number) => {
        const time = (now - start) / 1000;
        gl.uniform1f(uTime, time);
        gl.uniform1f(uScroll, controls.current?.scroll ?? 0);
        gl.uniform1f(uIntro, controls.current?.intro ?? 1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trail);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(64, now - prev);
        prev = now;

        // Refreeze: fade the trail a little every frame (frame-rate independent).
        const fade = 1 - Math.pow(0.965, dt / 16.67);
        ctx.fillStyle = `rgba(0,0,0,${fade.toFixed(3)})`;
        ctx.fillRect(0, 0, TRAIL_SIZE, TRAIL_SIZE);

        // Idle "heat wander": when nobody's interacting, a slow Lissajous path melts the frost.
        // This is the default motion on touch devices.
        if (now - lastInput > 2500) {
          const t = (now - start) / 1000;
          stamp(0.5 + 0.34 * Math.sin(t * 0.31), 0.5 + 0.26 * Math.sin(t * 0.47 + 1.3), 16, 0.08);
          last = null;
        }

        render(now);

        // Adaptive quality: sample the first 90 frames.
        if (frames < 90) {
          frames++;
          if (dt > 20) slowTime++;
          if (frames === 90 && slowTime > 45 && quality > 0.5) {
            quality = Math.max(0.5, quality * 0.7);
            frames = 0;
            slowTime = 0;
            resize();
          }
        }
      };

      const play = () => {
        if (running || reducedMotion || !visible || document.hidden) return;
        running = true;
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      };
      const pause = () => {
        running = false;
        cancelAnimationFrame(raf);
      };

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) play();
        else pause();
      });
      io.observe(canvas);
      const onVis = () => (document.hidden ? pause() : play());
      document.addEventListener("visibilitychange", onVis);

      if (reducedMotion) {
        render(start + 40_000); // a single, still frame
      } else {
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", onDown, { passive: true });
        play();
      }
      requestAnimationFrame(() => onReady?.());

      const onLost = (e: Event) => {
        e.preventDefault();
        pause();
        onFail?.();
      };
      canvas.addEventListener("webglcontextlost", onLost);

      cleanup = () => {
        pause();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        canvas.removeEventListener("webglcontextlost", onLost);
        gl.deleteTexture(tex);
        gl.deleteBuffer(buf);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set up once per mount
  }, [reducedMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />;
}
