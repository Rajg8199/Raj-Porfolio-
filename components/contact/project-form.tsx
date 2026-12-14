"use client";

import { useState } from "react";
import { budgets, projectTypes, site, timelines } from "@/lib/content";
import { Btn } from "@/components/ui/btn";
import { emptyEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/validate";
import s from "./project-form.module.css";

type Fields = Enquiry;
type Errors = EnquiryErrors;
const empty = emptyEnquiry;
const validate = validateEnquiry;

export function ProjectForm({ onDone, idPrefix = "pf" }: { onDone?: () => void; idPrefix?: string }) {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };
  const pick = (k: "type" | "budget", v: string) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`${idPrefix}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setServerMsg(data.error || "Something went wrong.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      setF(empty);
    } catch {
      setServerMsg("Network error.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className={s.done} role="status">
        <span className={s.doneMark} aria-hidden="true">
          ✓
        </span>
        <h3 className="h3">Thanks, message received.</h3>
        <p className="muted">I reply to every enquiry personally, usually within one working day (IST).</p>
        {onDone && (
          <Btn variant="dark" onClick={onDone}>
            Close
          </Btn>
        )}
      </div>
    );
  }

  const id = (k: string) => `${idPrefix}-${k}`;
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span className={s.err} id={id(`${k}-err`)} role="alert">
        {errors[k]}
      </span>
    ) : null;
  const aria = (k: keyof Fields) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? id(`${k}-err`) : undefined });

  return (
    <form className={s.form} onSubmit={submit} noValidate>
      <div className={s.row2}>
        <label className={s.field} htmlFor={id("name")}>
          <span>Name *</span>
          <input id={id("name")} name="name" autoComplete="name" value={f.name} onChange={set("name")} {...aria("name")} />
          {err("name")}
        </label>
        <label className={s.field} htmlFor={id("email")}>
          <span>Email *</span>
          <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" value={f.email} onChange={set("email")} {...aria("email")} />
          {err("email")}
        </label>
      </div>
      <label className={s.field} htmlFor={id("company")}>
        <span>Company or store</span>
        <input id={id("company")} name="company" autoComplete="organization" value={f.company} onChange={set("company")} placeholder="Brand name or store URL" />
      </label>

      <fieldset className={s.chipset} aria-describedby={errors.type ? id("type-err") : undefined}>
        <legend>Project type *</legend>
        <div className={s.chips} id={id("type")} tabIndex={-1}>
          {projectTypes.map((t) => (
            <label key={t} className={s.chip}>
              <input type="radio" name={`${idPrefix}-type`} value={t} checked={f.type === t} onChange={() => pick("type", t)} />
              <span>{t}</span>
            </label>
          ))}
        </div>
        {err("type")}
      </fieldset>

      <fieldset className={s.chipset} aria-describedby={errors.budget ? id("budget-err") : undefined}>
        <legend>Budget *</legend>
        <div className={s.chips} id={id("budget")} tabIndex={-1}>
          {budgets.map((b) => (
            <label key={b} className={s.chip}>
              <input type="radio" name={`${idPrefix}-budget`} value={b} checked={f.budget === b} onChange={() => pick("budget", b)} />
              <span>{b}</span>
            </label>
          ))}
        </div>
        {err("budget")}
      </fieldset>

      <label className={s.field} htmlFor={id("timeline")}>
        <span>Timeline *</span>
        <select id={id("timeline")} name="timeline" value={f.timeline} onChange={set("timeline")} {...aria("timeline")}>
          <option value="">Select…</option>
          {timelines.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {err("timeline")}
      </label>

      <label className={s.field} htmlFor={id("message")}>
        <span>Project description *</span>
        <textarea
          id={id("message")}
          name="message"
          rows={5}
          value={f.message}
          onChange={set("message")}
          placeholder="What are you selling, what's not working, and what would a great result look like?"
          {...aria("message")}
        />
        {err("message")}
      </label>

      {/* Honeypot: hidden from people, tempting to bots */}
      <label className={s.hp} aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" name="website" value={f.website} onChange={set("website")} />
      </label>

      {status === "error" && (
        <p className={s.serverErr} role="alert">
          {serverMsg} You can also email me directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}

      <div className={s.submit}>
        <Btn type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </Btn>
        <span className="muted">Usually a reply within one working day.</span>
      </div>
    </form>
  );
}
