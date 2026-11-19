import "server-only";
import { Resend } from "resend";

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured");
  return new Resend(apiKey);
}

function getFrom(): string {
  const from = process.env.EMAIL_FROM;
  if (!from) throw new Error("EMAIL_FROM is not configured");
  return from;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeSubject(str: string): string {
  return str.replace(/[\r\n]/g, " ");
}

type EmailDetail = { label: string; value: string; isEmail?: boolean };

function renderNotificationEmail({
  title,
  category,
  timestamp,
  details,
  contentLabel,
  content,
}: {
  title: string;
  category: string;
  timestamp: string;
  details: EmailDetail[];
  contentLabel: string;
  content: string;
}): string {
  const detailRows = details
    .map(({ label, value, isEmail }) => {
      const displayValue = escapeHtml(value);
      const valueHtml = isEmail && value
        ? `<a href="mailto:${encodeURIComponent(value)}" style="color:#6B1D2A;text-decoration:underline">${displayValue}</a>`
        : displayValue;
      return `<tr>
        <td style="padding:10px 16px 10px 0;border-bottom:1px solid #EAE4D9;color:#6B6360;font:12px Arial,sans-serif;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>
        <td style="padding:10px 0;border-bottom:1px solid #EAE4D9;color:#2A2523;font:14px Arial,sans-serif;vertical-align:top;word-break:break-word">${valueHtml}</td>
      </tr>`;
    })
    .join("");
  const contentHtml = escapeHtml(content).replace(/\r\n|\r|\n/g, "<br>");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#FAF6EE;color:#2A2523">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#FAF6EE;border-collapse:collapse">
    <tr><td align="center" style="padding:32px 16px">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="width:100%;max-width:600px;border-collapse:collapse">
        <tr><td style="height:4px;background:#B8943E;font-size:1px;line-height:1px">&nbsp;</td></tr>
        <tr><td style="padding:28px 32px;background:#531722;color:#ffffff">
          <p style="margin:0 0 8px;color:#C9A84C;font:700 11px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase">San Roque de Sampaloc Parish</p>
          <h1 style="margin:0;color:#ffffff;font:normal 30px Georgia,serif;line-height:1.2">${escapeHtml(title)}</h1>
        </td></tr>
        <tr><td style="padding:30px 32px 36px;background:#ffffff;border:1px solid #DDD5C8;border-top:0">
          <p style="margin:0 0 22px;color:#6B6360;font:13px Arial,sans-serif;line-height:1.5">${escapeHtml(category)} &nbsp;&bull;&nbsp; Received ${escapeHtml(timestamp)} (Manila time)</p>
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse">${detailRows}</table>
          <p style="margin:30px 0 10px;color:#7A6529;font:700 11px Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase">${escapeHtml(contentLabel)}</p>
          <div style="padding:18px 20px;background:#FAF6EE;border-left:3px solid #B8943E;color:#2A2523;font:14px Arial,sans-serif;line-height:1.7;word-break:break-word">${contentHtml}</div>
        </td></tr>
        <tr><td style="padding:18px 8px;text-align:center;color:#6B6360;font:12px Arial,sans-serif;line-height:1.5">Sent from the San Roque de Sampaloc Parish website.</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function sendContactEmail(fields: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  const to = process.env.CONTACT_TO_EMAIL;
  if (!to) throw new Error("CONTACT_TO_EMAIL is not configured");

  const resend = getResend();
  const timestamp = new Date().toLocaleString("en-PH", {
    timeZone: "Asia/Manila",
  });

  const text = [
    `Contact Form Submission`,
    `Received: ${timestamp}`,
    ``,
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone || "(not provided)"}`,
    `Subject: ${fields.subject}`,
    ``,
    `Message:`,
    fields.message,
  ].join("\n");

  const html = renderNotificationEmail({
    title: "New contact message",
    category: "Contact form",
    timestamp,
    details: [
      { label: "Name", value: fields.name },
      { label: "Email", value: fields.email, isEmail: true },
      { label: "Phone", value: fields.phone || "(not provided)" },
      { label: "Subject", value: fields.subject },
    ],
    contentLabel: "Message",
    content: fields.message,
  });

  const { error } = await resend.emails.send({
    from: getFrom(),
    to,
    subject: sanitizeSubject(`[Parish Contact] ${fields.subject}`),
    text,
    html,
  });
  if (error) throw new Error(`Resend rejected contact email: ${error.message}`);
}

export async function sendPrayerRequestEmail(fields: {
  name: string;
  email: string;
  intention: string;
  wantsContact: boolean;
}) {
  const to = process.env.PRAYER_TO_EMAIL;
  if (!to) throw new Error("PRAYER_TO_EMAIL is not configured");

  const resend = getResend();
  const timestamp = new Date().toLocaleString("en-PH", {
    timeZone: "Asia/Manila",
  });

  const text = [
    `Prayer Request`,
    `Received: ${timestamp}`,
    ``,
    `Name: ${fields.name || "(anonymous)"}`,
    `Email: ${fields.email || "(not provided)"}`,
    `Wants contact: ${fields.wantsContact ? "Yes" : "No"}`,
    ``,
    `Intention:`,
    fields.intention,
  ].join("\n");

  const html = renderNotificationEmail({
    title: "New prayer request",
    category: "Prayer request form",
    timestamp,
    details: [
      { label: "Name", value: fields.name || "(anonymous)" },
      { label: "Email", value: fields.email || "(not provided)", isEmail: !!fields.email },
      { label: "Wants contact", value: fields.wantsContact ? "Yes" : "No" },
    ],
    contentLabel: "Prayer intention",
    content: fields.intention,
  });

  const { error } = await resend.emails.send({
    from: getFrom(),
    to,
    subject: sanitizeSubject(`[Parish Prayer Request]${fields.name ? ` from ${fields.name}` : ""}`),
    text,
    html,
  });
  if (error) throw new Error(`Resend rejected prayer request email: ${error.message}`);
}
