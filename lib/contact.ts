import { siteConfig } from "./site";

// Single source of truth for contact channels. Pulls the raw numbers/email
// from siteConfig so updating siteConfig flows everywhere.
export const contactConfig = {
  phone: siteConfig.phone,
  phoneTel: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
  email: siteConfig.email,
  emailHref: `mailto:${siteConfig.email}`,
  whatsapp: siteConfig.whatsapp,
  officeHours: "Mon – Fri, 9:00am – 6:00pm WAT",
  responseTime: "We typically respond within one business day.",
};

export const phoneHref = contactConfig.phoneTel;
export const emailHref = contactConfig.emailHref;

export const enquiryMessages = {
  general: "Hello Oriri Properties, I'd like to make an enquiry.",
  speakWithTeam:
    "Hello Oriri Properties, I'd like to speak with someone on your team.",
  listing: (title: string) =>
    `Hello Oriri Properties, I'd like to enquire about "${title}".`,
  inspection: (title?: string) =>
    title
      ? `Hello Oriri Properties, I'd like to book an inspection for "${title}".`
      : "Hello Oriri Properties, I'd like to book a property inspection.",
  listProperty:
    "Hello Oriri Properties, I'd like to list a property with you. Please share the next steps.",
  investment:
    "Hello Oriri Properties, I'm interested in real estate investment opportunities.",
  management:
    "Hello Oriri Properties, I'd like to discuss property management for my property.",
};

export function whatsappUrl(message: string) {
  const phone = contactConfig.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// === Form layer =========================================================
// Submissions go through a single helper. Backend wiring is a one-function
// swap: drop in a fetch() to /api/enquiries and return its result.

export type EnquirySource =
  | "contact"
  | "property-enquiry"
  | "inspection"
  | "list-property";

export type EnquiryFormPayload = {
  name: string;
  email: string;
  phone?: string;
  interest?: string;
  budget?: string;
  message: string;
  propertyId?: string;
  propertyTitle?: string;
  source: EnquirySource;
};

export type SubmitResult =
  | { ok: true }
  | { ok: false; error: string };

// Submission strategy (in priority order):
//   1. If NEXT_PUBLIC_FORM_ENDPOINT is set, POST the payload as JSON. The
//      endpoint can be either:
//        - a hosted form service (Formspree, Web3Forms, Basin), or
//        - a same-origin Next.js API route on Vercel — e.g. create
//          app/api/enquiries/route.ts with a POST handler and set
//          NEXT_PUBLIC_FORM_ENDPOINT=/api/enquiries.
//   2. In dev with no endpoint, simulate a successful send and log to console
//      so designers can iterate without triggering anything real.
//   3. In production with no endpoint configured yet, fall back to opening
//      the user's email client with the enquiry prefilled. Acts as a safety
//      net until the API route or form service is wired up.
export async function submitEnquiry(
  payload: EnquiryFormPayload
): Promise<SubmitResult> {
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        return {
          ok: false,
          error: "Could not send. Please try WhatsApp or email.",
        };
      }
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: "Network error. Please try WhatsApp or email.",
      };
    }
  }

  if (process.env.NODE_ENV !== "production") {
    await new Promise((resolve) => setTimeout(resolve, 500));
    console.info("[Oriri enquiry — dev simulation]", payload);
    return { ok: true };
  }

  if (typeof window !== "undefined") {
    await new Promise((resolve) => setTimeout(resolve, 200));
    window.location.href = buildMailtoUrl(payload);
  }
  return { ok: true };
}

function buildMailtoUrl(p: EnquiryFormPayload): string {
  const subject = p.propertyTitle
    ? `Enquiry: ${p.propertyTitle}`
    : p.interest
      ? `Enquiry: ${p.interest}`
      : "Enquiry from oririproperties.com.ng";

  const lines = [`Name: ${p.name}`, `Email: ${p.email}`];
  if (p.phone) lines.push(`Phone: ${p.phone}`);
  if (p.interest) lines.push(`Service: ${p.interest}`);
  if (p.budget) lines.push(`Budget / timeline: ${p.budget}`);
  if (p.propertyTitle) {
    lines.push(
      `Property: ${p.propertyTitle}${p.propertyId ? ` (${p.propertyId})` : ""}`
    );
  }
  lines.push("", "Message:", p.message);

  return `mailto:${contactConfig.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}
