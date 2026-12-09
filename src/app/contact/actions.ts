"use server";

import { Resend } from "resend";
import { site } from "@/lib/site";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fields?: Record<string, string> };

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/**
 * Contact form server action. Sends via Resend when RESEND_API_KEY is set;
 * otherwise reports that the form isn't configured, and the UI points to email instead.
 */
export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real people never fill a field they can't see.
  if (String(formData.get("company") ?? "").length > 0) return { status: "success" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const fields = { name, email, message };

  if (!name || name.length > 120) return { status: "error", message: "Please add your name.", fields };
  if (!isEmail(email)) return { status: "error", message: "That email address doesn't look right.", fields };
  if (message.length < 10 || message.length > 5000)
    return { status: "error", message: "Your message should be between 10 and 5,000 characters.", fields };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return {
      status: "error",
      message: `The form isn't connected yet — please email ${site.email} directly.`,
      fields,
    };
  }

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL ?? site.email,
      replyTo: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    });
    if (error) throw new Error(error.message);
    return { status: "success" };
  } catch {
    return { status: "error", message: `Something went wrong sending that. Please email ${site.email}.`, fields };
  }
}
