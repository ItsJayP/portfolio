"use client";

import { useActionState, useId } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";

const initial: ContactState = { status: "idle" };

function Field({
  label,
  name,
  type = "text",
  textarea = false,
  autoComplete,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
  defaultValue?: string;
}) {
  const id = useId();
  const cls =
    "peer w-full border-0 border-b border-line-strong bg-transparent pt-7 pb-3 text-lg text-frost outline-none transition-colors duration-300 placeholder:text-transparent focus:border-heat";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={name} required rows={5} placeholder={label} defaultValue={defaultValue} className={`${cls} resize-none`} />
      ) : (
        <input id={id} name={name} type={type} required placeholder={label} autoComplete={autoComplete} defaultValue={defaultValue} className={cls} />
      )}
      {/* Floating label: sits in the field when empty, lifts on focus / when filled. */}
      <label
        htmlFor={id}
        className="label pointer-events-none absolute top-1 left-0 transition-all duration-300 ease-expo peer-placeholder-shown:top-8 peer-placeholder-shown:text-base peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case peer-focus:top-1 peer-focus:text-xs peer-focus:tracking-[0.08em] peer-focus:uppercase peer-focus:text-heat"
      >
        {label}
      </label>
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const fields = state.status === "error" ? state.fields : undefined;

  if (state.status === "success") {
    return (
      <div role="status" className="border border-line bg-ink-2 p-10">
        <p className="label mb-4 text-heat!">Message sent</p>
        <p className="text-2xl tracking-[-0.03em]">Thanks — I&apos;ll get back to you within a couple of days.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-8" noValidate={false}>
      <Field label="Your name" name="name" autoComplete="name" defaultValue={fields?.name} />
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={fields?.email} />
      <Field label="What's on your mind?" name="message" textarea defaultValue={fields?.message} />

      {/* Honeypot (hidden from people and assistive tech). */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-3 rounded-full bg-heat px-8 py-4 font-medium text-ink transition-[transform,opacity] duration-500 ease-expo hover:scale-105 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
          <span aria-hidden="true" className="transition-transform duration-500 ease-expo group-hover:translate-x-1">
            →
          </span>
        </button>
        <p role="alert" aria-live="assertive" className="text-sm text-heat">
          {state.status === "error" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}
