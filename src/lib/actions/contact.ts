"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validation";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/email";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Record<string, string[]>;
  /** What the visitor typed, sent back on error so React's post-submit form reset refills the fields. */
  values?: Record<string, string>;
};

export async function submitContactForm(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const values = { name: String(formData.get("name") ?? ""), email: String(formData.get("email") ?? ""), phone: String(formData.get("phone") ?? ""), subject: String(formData.get("subject") ?? ""), message: String(formData.get("message") ?? "") };
  const headerStore = await headers();
  const ip = headerStore.get("cf-connecting-ip")?.trim() || "unknown";
  const rateCheck = checkRateLimit(`contact:${ip}`);
  if (!rateCheck.allowed) {
    return {
      status: "error",
      values,
      message: `Too many submissions. Please try again in ${rateCheck.retryAfterSeconds} seconds.`,
    };
  }

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    turnstileToken: formData.get("cf-turnstile-response"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      values,
      message: "Please correct the errors below.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const tokenValid = await verifyTurnstileToken(
    parsed.data.turnstileToken,
    "contact"
  );
  if (!tokenValid) {
    return {
      status: "error",
      values,
      message: "Verification failed. Please try again.",
    };
  }

  try {
    await sendContactEmail({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone ?? "",
      subject: parsed.data.subject,
      message: parsed.data.message,
    });
  } catch (error) {
    console.error("Contact form email delivery failed", error);
    return {
      status: "error",
      values,
      message: "We could not send your message right now. Please try again later.",
    };
  }

  return {
    status: "success",
    message:
      "Thank you for reaching out. We will get back to you as soon as possible.",
  };
}
