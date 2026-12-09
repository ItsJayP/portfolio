# Jay Patel — Portfolio

Personal site of Jaykumar (Jay) Patel, full-stack software engineer.
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger + SplitText · Lenis · raw WebGL · MDX.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` to set the site URL and enable the contact form (Resend).

## Where things live

| Change…                         | Edit                                                     |
| ------------------------------- | -------------------------------------------------------- |
| Name, email, links, availability | `src/lib/site.ts`                                       |
| Projects (cards, index, SEO)    | `src/lib/projects.ts`                                    |
| Case-study body                 | `src/content/work/<slug>.mdx`                            |
| Experience + toolkit            | `src/lib/profile.ts`                                     |
| Colours, type scale, easing     | `src/app/globals.css` (`:root` + `@theme`)               |
| Résumé download                 | drop `public/resume.pdf` — the button appears by itself  |

**Adding a project:** add an entry to `projects.ts`, a screenshot in `public/work/`, and `src/content/work/<slug>.mdx`. The route, sitemap entry and OG image are generated.

MDX case studies can use `<Section>`, `<Flow>`, `<Facts>`, `<Callout>` and `<Todo>` (visible in `next dev` only — use it for notes to yourself).

## Structure

```
src/
  app/                    routes, metadata, sitemap, robots, OG images, 404
  components/
    hero/                 Hero + FrostField (WebGL) + GLSL
    home/                 home sections
    work/  case-study/    work index, project media, MDX components
    motion/               SmoothScroll, Cursor, Magnetic, SplitReveal, ScrubWords, Marquee, PageTransition
    layout/  ui/  seo/    header, footer, preloader, small UI, JSON-LD
  content/work/           case studies (MDX)
  lib/                    site config, data, gsap registration, stores
```

## Motion & accessibility rules

- Every GSAP animation lives inside `gsap.matchMedia()` with a `prefers-reduced-motion` branch.
- Page transitions use React `<ViewTransition>` + CSS; reduced motion falls back to a short fade.
- WebGL only loads on capable devices (≥4 cores, ≥4 GB, no Save-Data), after idle, and pauses off-screen.
- The custom cursor only exists on fine pointers; the native cursor is restored everywhere else.
