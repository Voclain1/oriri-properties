"use client";

import { useState } from "react";
import Button from "./Button";
import WhatsAppButton from "./WhatsAppButton";
import {
  submitEnquiry,
  enquiryMessages,
  type EnquiryFormPayload,
  type EnquirySource,
} from "@/lib/contact";

const inquiryTypes = [
  "Request more details",
  "Book an inspection",
  "Make an offer",
  "Discuss financing",
  "Other",
];

const inputBase =
  "w-full bg-white border border-soft-gray rounded-sm px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-colors";
const labelBase =
  "block text-xs uppercase tracking-widest text-navy font-medium mb-2";

type Props = {
  propertyId?: string;
  propertyTitle?: string;
  defaultInquiryType?: string;
  source?: EnquirySource;
  className?: string;
};

type Status = "idle" | "submitting" | "success" | "error";

export default function PropertyEnquiryForm({
  propertyId,
  propertyTitle,
  defaultInquiryType,
  source = "property-enquiry",
  className,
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
        (String(data.get("inquiryType") || "") || undefined) as
          | string
          | undefined,
      message: String(data.get("message") || ""),
      propertyId,
      propertyTitle,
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
      <div
        className={
          "bg-white border border-soft-gray rounded p-8 sm:p-10 text-center shadow-card " +
          (className ?? "")
        }
      >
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
        <h3 className="text-2xl">Enquiry received.</h3>
        <p className="mt-4 text-charcoal-muted max-w-md mx-auto">
          A property advisor will get back to you within one business day
          {propertyTitle ? ` about "${propertyTitle}"` : ""}.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-sm text-navy hover:text-gold transition-colors underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      className={
        "bg-white border border-soft-gray rounded p-6 sm:p-8 shadow-card space-y-5 " +
        (className ?? "")
      }
    >
      <div>
        <p className="eyebrow mb-3">Property enquiry</p>
        <span className="block w-12 h-px bg-gold" />
        {propertyTitle && (
          <p className="mt-4 text-sm text-charcoal">
            Enquiring about{" "}
            <span className="font-medium text-navy">{propertyTitle}</span>
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="pe-name" className={labelBase}>
            Full name <span className="text-gold">*</span>
          </label>
          <input
            id="pe-name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor="pe-email" className={labelBase}>
            Email <span className="text-gold">*</span>
          </label>
          <input
            id="pe-email"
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
          <label htmlFor="pe-phone" className={labelBase}>
            Phone / WhatsApp
          </label>
          <input
            id="pe-phone"
            name="phone"
            type="tel"
            placeholder="+234"
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor="pe-type" className={labelBase}>
            I&apos;d like to <span className="text-gold">*</span>
          </label>
          <select
            id="pe-type"
            name="inquiryType"
            defaultValue={defaultInquiryType ?? ""}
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
              Select…
            </option>
            {inquiryTypes.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="pe-message" className={labelBase}>
          Message <span className="text-gold">*</span>
        </label>
        <textarea
          id="pe-message"
          name="message"
          rows={4}
          required
          placeholder="Share a preferred inspection date, financing approach, or any specific questions."
          className={inputBase + " resize-none"}
        />
      </div>

      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <Button size="md" disabled={submitting}>
          {submitting ? "Sending…" : "Send enquiry"}
        </Button>
        <WhatsAppButton
          message={
            propertyTitle
              ? enquiryMessages.listing(propertyTitle)
              : enquiryMessages.general
          }
          label="Enquire on WhatsApp"
        />
      </div>
      <p className="text-xs text-charcoal-muted">
        Your details stay with our team — we don&apos;t share or sell contact
        information.
      </p>
    </form>
  );
}
