"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  "Wedding",
  "Engagement / Pre-nup",
  "Birthday",
  "Debut",
  "Baptism",
  "Corporate Event",
  "Family / Portrait",
  "Other",
];

const ROSE = "#c08a85";
const ROSE_HOVER = "#b07a76";

// Email is split + assembled at runtime to slow casual scraping. Not a real
// defense — pair with a server-side relay for production use.
const EMAIL_PARTS = ["ajlouissemanabat0", "gmail.com"];
const getEmail = () => `${EMAIL_PARTS[0]}@${EMAIL_PARTS[1]}`;

type SubmitState = "idle" | "submitting" | "ok" | "fallback";

export function CtaSection() {
  const [state, setState] = useState<SubmitState>("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const fd = new FormData(form);
    // Honeypot: if the hidden "website" field is filled, silently drop.
    if (String(fd.get("website") ?? "").trim() !== "") return;

    setState("submitting");
    const params = new URLSearchParams({
      subject: `New inquiry — ${fd.get("category") ?? "General"}`,
      body: [
        `Name: ${fd.get("firstName")} ${fd.get("lastName")}`,
        `Email: ${fd.get("email")}`,
        `Phone: ${fd.get("phone")}`,
        `Category: ${fd.get("category")}`,
        "",
        "Message:",
        String(fd.get("message") ?? ""),
      ].join("\n"),
    });
    const href = `mailto:${getEmail()}?${params.toString()}`;

    // If the browser doesn't navigate to a mail handler within ~1s, surface a
    // fallback so the user always has a path to reach us.
    const sentinel = window.setTimeout(() => setState("fallback"), 1200);
    window.addEventListener(
      "blur",
      () => {
        window.clearTimeout(sentinel);
        setState("ok");
      },
      { once: true }
    );
    window.location.href = href;
  };

  // text-base (16px) prevents iOS zoom-on-focus; min-h-[44px] meets the WCAG
  // 2.5.5 touch target. Both intentionally larger than visual mock.
  const inputClass =
    "w-full min-h-[44px] rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-base text-white placeholder:text-neutral-400 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 invalid:[&:not(:placeholder-shown):not(:focus)]:border-rose-500/60 transition-colors";

  return (
    <section
      id="contact"
      className="relative bg-neutral-950 py-24 text-neutral-100 sm:py-32"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* Left: pitch */}
        <div>
          <h2
            id="cta-heading"
            className="text-balance font-serif text-4xl sm:text-6xl"
          >
            Your story deserves a permanent home.
          </h2>
          <div className="mt-6 max-w-xl space-y-5 text-neutral-300 leading-relaxed">
            <p>
              The journey to preserving your life&rsquo;s most beautiful
              chapters begins with a single hello. Whether you have a clear
              vision or just a date on the calendar, we&rsquo;re here to help
              you turn those passing seconds into a lifetime of treasures.
            </p>
            <p>
              Based in San Fernando, we are ready to capture your story
              wherever it unfolds. Reach out today to check our availability;
              we&rsquo;ll get back to you with a custom quote within 24 hours.
            </p>
          </div>
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-white px-8 text-neutral-900 hover:bg-white/90"
            >
              <Link href="#contact-form">Get in Touch</Link>
            </Button>
          </div>
        </div>

        {/* Right: dark glassy contact form card */}
        <div
          id="contact-form"
          className="scroll-mt-24 rounded-3xl border border-white/10 bg-neutral-900/60 p-6 backdrop-blur-md sm:p-10"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-300">
            Contact Us
          </p>
          <h3 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
            Let&rsquo;s start the conversation.
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            Tell us about your event, your vision, or the moments you never
            want to forget. We can&rsquo;t wait to help you make them timeless.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-3">
            {/* Honeypot — visually & semantically hidden, bots fill it */}
            <div aria-hidden="true" className="absolute -left-[9999px] top-0">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="sr-only" htmlFor="lastName">Last name</label>
              <input
                id="lastName"
                name="lastName"
                required
                autoComplete="family-name"
                placeholder="Last Name"
                className={inputClass}
              />
              <label className="sr-only" htmlFor="firstName">First name</label>
              <input
                id="firstName"
                name="firstName"
                required
                autoComplete="given-name"
                placeholder="First Name"
                className={inputClass}
              />
            </div>

            <label className="sr-only" htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="Email"
              className={inputClass}
            />

            <label className="sr-only" htmlFor="phone">Phone number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="Phone Number"
              className={inputClass}
            />

            <label className="sr-only" htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              required
              defaultValue=""
              className={`${inputClass} appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10`}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23d4d4d4'><path d='M4 6l4 4 4-4z'/></svg>\")",
              }}
            >
              <option value="" disabled className="bg-neutral-900">
                Choose Category
              </option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-neutral-900">
                  {c}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Message"
              className={`${inputClass} resize-y`}
            />

            <button
              type="submit"
              disabled={state === "submitting"}
              className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-lg font-medium text-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 disabled:opacity-70"
              style={{ backgroundColor: ROSE }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = ROSE_HOVER)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = ROSE)}
            >
              {state === "submitting" ? "Opening email app…" : "Send Message"}
            </button>

            <p className="pt-1 text-center text-[11px] leading-relaxed text-neutral-400">
              By sending this form, you agree to be contacted by Shutter UP
              Studios about your inquiry. We won&rsquo;t share your details.
            </p>

            <div className="min-h-[1.25rem] pt-1 text-center text-xs" aria-live="polite">
              {state === "ok" && (
                <p className="text-emerald-300/90">
                  Email app opened — finish sending it there. We&rsquo;ll reply
                  within 24 hours.
                </p>
              )}
              {state === "fallback" && (
                <p className="text-amber-300/90">
                  No email app detected. Email us directly at{" "}
                  <a
                    href={`mailto:${getEmail()}`}
                    className="underline underline-offset-2 hover:text-white"
                  >
                    {getEmail()}
                  </a>{" "}
                  or{" "}
                  <Link
                    href="https://www.facebook.com/ShutterupStudios08"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-white"
                  >
                    message us on Facebook
                  </Link>
                  .
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
