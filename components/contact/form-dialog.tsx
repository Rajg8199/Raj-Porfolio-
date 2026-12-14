"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { site } from "@/lib/content";
import { OPEN_FORM_EVENT } from "./open-form";
import { ProjectForm } from "./project-form";
import s from "./form-dialog.module.css";

/** Native <dialog> for project enquiries, opened via openProjectForm(). */
export function FormDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const open = () => {
      const d = ref.current;
      if (!d || d.open) return;
      setKey((k) => k + 1);
      d.showModal();
      window.__lenis?.stop();
    };
    window.addEventListener(OPEN_FORM_EVENT, open);
    return () => window.removeEventListener(OPEN_FORM_EVENT, open);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-labelledby="pf-title"
      onClose={() => window.__lenis?.start()}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className={s.panel} data-lenis-prevent>
        <div className={s.head}>
          <div>
            <span className="eyebrow">New project</span>
            <h2 id="pf-title" className={s.title}>
              Let&apos;s work together
            </h2>
            <p className="muted">
              Tell me about your store. Prefer email? <a className="ulink" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <button className={s.close} onClick={close} aria-label="Close">
            <X size={18} strokeWidth={1.6} />
          </button>
        </div>
        <ProjectForm key={key} onDone={close} idPrefix="dlg" />
      </div>
    </dialog>
  );
}
