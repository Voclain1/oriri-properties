"use client";

import { useState } from "react";
import Button from "./Button";
import {
  submitEnquiry,
  type EnquiryFormPayload,
  type EnquirySource,
} from "@/lib/contact";

const interests = [
  "Buy a property",
  "Lease a property",
  "Sell or list a property",
  "Property management",
  "Real estate investment",
  "Land acquisition & development",
  "Construction & development",
  "Facility management",
  "Permits & documentation",
  "General enquiry",
];

const inputBase =
  "w-full bg-white border border-soft-gray rounded-sm px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-colors";

const labelBase =
  "block text-xs uppercase tracking-widest text-navy font-medium mb-2";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  source?: EnquirySource;
  defaultInterest?: string;
};

export default function ContactForm({
  source = "contact",
  defaultInterest,
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);

    const data = new FormData(e.currentTarget);
    const payload: EnquiryFormPayload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: (String(data.get("phone") || "") || undefined) as string | undefined,
      interest:
        (String(data.get("interest") || "") || undefined) as
          | string
          | undefined,
      budget:
        (String(data.get("budget") || "") || undefined) as string | undefined,
      message: String(data.get("message") || ""),
      source,
    };

    const result = await submitEnquiry(payload);
    if (result.ok) {
      setStatus("success");
    } else {
      setError(result.error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-white border border-soft-gray rounded p-8 sm:p-12 text-center shadow-card">
        <div className="w-12 h-12 mx-auto mb-6 rounded-full bg-gold/15 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C8A24A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="text-2xl">Thank you — message received.</h3>
        <p className="mt-4 text-charcoal-muted max-w-md mx-auto">
          A member of our team will be in touch within one business day. If
          it&apos;s urgent, message us on WhatsApp or call the office directly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-sm text-navy hover:text-gold transition-colors underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-soft-gray rounded p-6 sm:p-8 lg:p-10 shadow-card space-y-5"
    >
      <div>
        <p className="eyebrow mb-3">Send a message</p>
        <span className="block w-12 h-px bg-gold" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelBase}>
            Full name <span className="text-gold">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelBase}>
            Email <span className="text-gold">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelBase}>
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+234"
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor="interest" className={labelBase}>
            Service enquiry <span className="text-gold">*</span>
          </label>
          <select
            id="interest"
            name="interest"
            defaultValue={defaultInterest ?? ""}
            required
            className={inputBase + " appearance-none bg-no-repeat"}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232F2F2F' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
              backgroundPosition: "right 12px center",
              backgroundSize: "16px",
              paddingRight: "40px",
            }}
          >
            <option value="" disabled>
              Select a service
            </option>
            {interests.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className={labelBase}>
          Budget or timeline (optional)
        </label>
        <input
          id="budget"
          name="budget"
          type="text"
          placeholder="e.g. ₦50M, looking to close in 3 months"
          className={inputBase}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelBase}>
          Message <span className="text-gold">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Share a brief on what you're looking for, your location preference, and anything specific we should know."
          className={inputBase + " resize-none"}
        />
      </div>

      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="pt-2">
        <Button size="md" fullWidth disabled={submitting}>
          {submitting ? "Sending…" : "Send message"}
        </Button>
        <p className="mt-4 text-xs text-charcoal-muted text-center sm:text-left">
          We typically respond within one business day. Your details stay with
          our team — we don&apos;t share or sell contact information.
        </p>
      </div>
    </form>
  );
}
