import { NextResponse } from "next/server";
import { emptyEnquiry, validateEnquiry, type Enquiry } from "@/lib/validate";

/**
 * Project enquiry endpoint. Configure ONE destination with env vars:
 *
 *   CONTACT_WEBHOOK_URL   POSTs the enquiry as JSON (Formspree, Make, Zapier,
 *                         Slack/Discord incoming webhooks, your own API…)
 *
 *   RESEND_API_KEY        Sends an email through Resend's REST API
 *   CONTACT_TO_EMAIL      where enquiries arrive (e.g. you@gmail.com)
 *   CONTACT_FROM_EMAIL    a sender on a domain verified in Resend
 *                         (defaults to Resend's onboarding sender)
 *
 * With nothing configured the route answers 503 and the form shows the
 * email fallback, so an enquiry is never silently dropped.
 */
export async function POST(req: Request) {
  let raw: Partial<Enquiry>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const f: Enquiry = { ...emptyEnquiry };
  for (const k of Object.keys(emptyEnquiry) as (keyof Enquiry)[]) {
    const v = raw[k];
    f[k] = typeof v === "string" ? v.slice(0, 6000) : "";
  }

  // Honeypot filled: pretend success, deliver nothing
  if (f.website) return NextResponse.json({ ok: true });

  const errors = validateEnquiry(f);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });

  const payload = {
    name: f.name.trim(),
    email: f.email.trim(),
    company: f.company.trim(),
    projectType: f.type,
    budget: f.budget,
    timeline: f.timeline,
    message: f.message.trim(),
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  try {
    if (webhook) {
      const r = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, text: summary(payload) }),
      });
      if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
      return NextResponse.json({ ok: true });
    }

    if (resendKey && to) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [to],
          reply_to: payload.email,
          subject: `New project enquiry: ${payload.name}${payload.company ? ` (${payload.company})` : ""}`,
          text: summary(payload),
        }),
      });
      if (!r.ok) throw new Error(`Resend responded ${r.status}`);
      return NextResponse.json({ ok: true });
    }
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    return NextResponse.json({ error: "Your message couldn't be delivered just now." }, { status: 502 });
  }

  return NextResponse.json({ error: "The contact form isn't connected yet." }, { status: 503 });
}

function summary(p: Record<string, string>) {
  return [
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    `Company: ${p.company || "-"}`,
    `Project type: ${p.projectType}`,
    `Budget: ${p.budget}`,
    `Timeline: ${p.timeline}`,
    "",
    p.message,
  ].join("\n");
}
