"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/content/types";
import { leadSchema } from "@/lib/form-schema";
import { KilimBorder } from "@/components/ornaments/KilimBorder";
import { Button } from "@/components/ui/Button";

interface CtaFormProps {
  dict: Dictionary;
}

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<"name" | "contact" | "project", string>>;

const fieldClass =
  "border-0 border-b border-rule bg-transparent px-0 py-2 text-ink placeholder:text-muted/70 " +
  "focus:border-copper-fill focus:outline-none";

/**
 * Reads ?tema= and hands the resolved category down as a key. Arriving via
 * a card's "Подробнее ↗" link changes that query param without a full page
 * load (same page, client-side nav) — keying the form on it forces React
 * to remount CtaFormFields with a freshly-initialized project text instead
 * of reaching for a setState-in-effect to patch it after the fact.
 */
function CtaFormWithParams({ dict }: CtaFormProps) {
  const searchParams = useSearchParams();
  const category = searchParams.get("tema") ?? "";
  return <CtaFormFields key={category} dict={dict} category={category} />;
}

function CtaFormFields({ dict, category }: CtaFormProps & { category: string }) {
  const f = dict.ctaForm;
  const initialProject = category && f.categoryPrefill[category] ? f.categoryPrefill[category] : "";

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [project, setProject] = useState(initialProject);
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsed = leadSchema.safeParse({ name, contact, project, category, company });
    if (!parsed.success) {
      // Zod's own issue text is an internal marker, not copy — every
      // validation failure here is a blank required field, so one
      // localized message covers all of them.
      const flat = parsed.error.flatten().fieldErrors;
      setErrors({
        name: flat.name ? f.fields.requiredError : undefined,
        contact: flat.contact ? f.fields.requiredError : undefined,
        project: flat.project ? f.fields.requiredError : undefined,
      });
      return;
    }
    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col gap-3 py-8">
        <h3 className="h-card normal-case tracking-normal text-lg">{f.successTitle}</h3>
        <p className="text-sm leading-relaxed text-muted">{f.successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-wide text-copper-ink">{f.fields.name}</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={f.fields.namePlaceholder}
          className={fieldClass}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name ? <span className="text-xs text-copper-ink">{errors.name}</span> : null}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-wide text-copper-ink">{f.fields.contact}</span>
        <input
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder={f.fields.contactPlaceholder}
          className={fieldClass}
          aria-invalid={Boolean(errors.contact)}
        />
        {errors.contact ? <span className="text-xs text-copper-ink">{errors.contact}</span> : null}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-wide text-copper-ink">{f.fields.project}</span>
        <textarea
          value={project}
          onChange={(e) => setProject(e.target.value)}
          placeholder={f.fields.projectPlaceholder}
          rows={4}
          className={`${fieldClass} resize-none`}
          aria-invalid={Boolean(errors.project)}
        />
        {errors.project ? <span className="text-xs text-copper-ink">{errors.project}</span> : null}
      </label>

      {/* Honeypot — hidden from sighted and AT users, bots fill every field they find. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input
            type="text"
            name="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      {status === "error" ? (
        <div className="flex flex-col gap-1 rounded-lg border border-copper-ink/30 bg-copper-fill/10 p-4">
          <p className="text-sm font-medium text-copper-ink">{f.errorTitle}</p>
          <p className="text-sm text-muted">{f.errorText}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 pt-2">
        <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? f.submitting : f.submit}
        </Button>
        <p className="text-xs text-muted">{f.privacyNote}</p>
      </div>
    </form>
  );
}

export function CtaForm({ dict }: CtaFormProps) {
  const f = dict.ctaForm;

  return (
    <section id="cta" className="py-20 md:py-28">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-raised)] md:grid-cols-2">
          <div className="relative flex flex-col justify-center gap-4 overflow-hidden bg-graphite-900 p-10 text-paper-on-graphite sm:p-14">
            <KilimBorder className="absolute inset-0 h-full w-full text-copper-glow/10" />
            <p className="eyebrow relative z-10" data-on="dark">
              {f.eyebrow}
            </p>
            <h2 className="h-section relative z-10">
              {f.titleBefore} <span className="text-copper-glow">{f.titleAccent}</span>
              {f.titleAfter ? ` ${f.titleAfter}` : ""}
            </h2>
            <p className="lede relative z-10" data-on="dark">
              {f.subtitle}
            </p>
          </div>

          <div className="bg-paper-raised p-10 sm:p-14">
            <Suspense fallback={<div className="h-96" aria-hidden="true" />}>
              <CtaFormWithParams dict={dict} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
