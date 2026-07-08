"use client";

import { useState } from "react";
import { PROFILE } from "@/lib/projects";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Motion";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="scroll-mt-24 border-t border-ink/12 py-20 md:py-32">
      <SectionHeading label="Contact — Studio" number="—" className="mb-14" />

      <div className="grid grid-cols-1 gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr]">
        {/* form */}
        <Reveal>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="flex flex-col gap-6"
            aria-label="Contact form"
          >
            <Field label="Name" name="name" autoComplete="name" required />
            <Field
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
            <Field label="Project / Enquiry" name="subject" />
            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-[0.68rem] uppercase tracking-[0.2em] text-ink/55"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="resize-none border-b border-ink/25 bg-transparent py-2 text-lg outline-none transition-colors focus:border-terracotta"
              />
            </div>
            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="border border-ink bg-ink px-6 py-3 text-[0.72rem] uppercase tracking-[0.22em] text-paper transition-colors hover:bg-terracotta hover:border-terracotta"
              >
                Send enquiry
              </button>
              {sent && (
                <span className="text-sm text-terracotta" role="status">
                  Thanks — we&apos;ll be in touch.
                </span>
              )}
            </div>
            <p className="text-xs text-ink/50">
              This demo form does not submit anywhere. Reach me directly at{" "}
              <a href={`mailto:${PROFILE.email}`} className="underline decoration-terracotta">
                {PROFILE.email}
              </a>
              .
            </p>
          </form>
        </Reveal>

        {/* direct details */}
        <Reveal delay={0.1} className="flex flex-col gap-9">
          <div>
            <p className="label mb-3">Email</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="block font-display text-2xl tracking-tight text-ink transition-colors hover:text-terracotta md:text-3xl"
            >
              {PROFILE.email}
            </a>
          </div>

          <div>
            <p className="label mb-3">Phone</p>
            <a
              href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
              className="block text-xl text-ink/85 transition-colors hover:text-terracotta"
            >
              {PROFILE.phone}
            </a>
          </div>

          <div>
            <p className="label mb-3">Address</p>
            <address className="not-italic text-base leading-relaxed text-ink/75">
              {PROFILE.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>

          <div>
            <p className="label mb-3">LinkedIn</p>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-base text-ink/85 transition-colors hover:text-terracotta"
            >
              {PROFILE.linkedinLabel}
              <span aria-hidden>↗</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={name}
        className="text-[0.68rem] uppercase tracking-[0.2em] text-ink/55"
      >
        {label}
        {required && <span className="text-terracotta"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="border-b border-ink/25 bg-transparent py-2 text-lg outline-none transition-colors focus:border-terracotta"
      />
    </div>
  );
}
