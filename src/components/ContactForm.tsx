"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { contactEmail } from "@/src/site";
import { headerCta } from "./site-links";
import { buttonClass, focusRingOnBand } from "./styles";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xleylwyv";

const teamSizes = ["1–10", "11–50", "51–200", "201+"];

const budgets = [
  "Under $10k",
  "$10k–$25k",
  "$25k–$100k",
  "$100k+",
  "Not sure yet",
];

// Campaign tags worth keeping with an inquiry; they are read from the page URL
// when the form is sent. Anything else in the URL is ignored, so a stray
// `?email=` can never overwrite a field the visitor typed.
const trackingKey = /^(utm_[a-z]+|gclid|msclkid|ref)$/;

type Status = "idle" | "sending" | "sent" | "error";

const label = "text-label text-band-ink";

const fieldBase =
  "w-full rounded-md border border-solid border-band-muted bg-band-raised px-space-3 py-[10px] text-[16px] leading-[24px] text-band-ink [color-scheme:dark] placeholder:text-band-muted focus:border-band-ink focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-band-accent";

const field = `${fieldBase} min-h-[44px]`;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const confirmationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") confirmationRef.current?.focus();
  }, [status]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const body = new FormData(event.currentTarget);
    new URLSearchParams(window.location.search).forEach((value, key) => {
      if (trackingKey.test(key)) body.set(key, value.slice(0, 200));
    });
    setStatus("sending");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  // The confirmation replaces the form, so a sent inquiry can't be sent twice.
  if (status === "sent") {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col gap-space-2 rounded-lg border border-solid border-band-line bg-band-raised p-space-6 outline-none"
      >
        <p className="font-display text-heading-sm text-band-ink">
          Thanks. Your message is with us.
        </p>
        <p className="text-body text-band-muted">
          We&apos;ll reply within one business day.
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    // `action` and `method` let the form post to Formspree on its own if the
    // script hasn't loaded; with the script, `onSubmit` sends it in place.
    <form
      action={FORMSPREE_ENDPOINT}
      method="POST"
      onSubmit={onSubmit}
      className="grid grid-cols-1 gap-x-space-6 gap-y-space-4 min-[641px]:grid-cols-2"
    >
      <input type="hidden" name="_subject" value="New inquiry from arcron.systems" />
      {/* Honeypot: people never see it, and Formspree drops any submission
          that fills it in. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex min-w-0 flex-col gap-space-2">
        <label htmlFor="cf-name" className={label}>
          Name
        </label>
        <input id="cf-name" name="name" autoComplete="name" required className={field} />
      </div>

      <div className="flex min-w-0 flex-col gap-space-2">
        <label htmlFor="cf-email" className={label}>
          Work email
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={field}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-space-2">
        <label htmlFor="cf-company" className={label}>
          Company
        </label>
        <input
          id="cf-company"
          name="company"
          autoComplete="organization"
          required
          className={field}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-space-2">
        <label htmlFor="cf-size" className={label}>
          Team size
        </label>
        <select id="cf-size" name="team_size" required defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {teamSizes.map((size) => (
            <option key={size}>{size}</option>
          ))}
        </select>
      </div>

      <div className="flex min-w-0 flex-col gap-space-2 min-[641px]:col-span-2">
        <label htmlFor="cf-budget" className={label}>
          Budget
        </label>
        <select id="cf-budget" name="budget" required defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {budgets.map((budget) => (
            <option key={budget}>{budget}</option>
          ))}
        </select>
      </div>

      <div className="flex min-w-0 flex-col gap-space-2 min-[641px]:col-span-2">
        <label htmlFor="cf-task" className={label}>
          Which task eats the most hours, or what would you like built?
        </label>
        <textarea
          id="cf-task"
          name="task"
          required
          placeholder="For example: we retype every invoice from email into QuickBooks, or our customers need a portal to check order status."
          className={`${fieldBase} min-h-[132px] resize-y`}
        />
      </div>

      <div className="flex flex-col items-start gap-space-3 min-[641px]:col-span-2">
        <button type="submit" disabled={sending} className={buttonClass("primary", true)}>
          {sending ? "Sending…" : headerCta.label}
        </button>
        {status === "error" && (
          <p role="alert" className="text-body-sm text-band-ink">
            Your message didn&apos;t send. Try again in a minute, or email{" "}
            <a
              href={`mailto:${contactEmail}`}
              className={`rounded-sm text-band-accent underline decoration-1 underline-offset-4 hover:decoration-2 ${focusRingOnBand}`}
            >
              {contactEmail}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
