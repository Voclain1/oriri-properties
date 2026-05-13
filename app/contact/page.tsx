import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import ContactForm from "@/components/ui/ContactForm";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import PhoneButton from "@/components/ui/PhoneButton";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";
import { emailHref, enquiryMessages, phoneHref, whatsappUrl } from "@/lib/contact";

const pageTitle =
  "Contact Oriri Properties — Real Estate Company in Lagos, Nigeria";
const pageDescription =
  "Speak with Oriri Properties and Investment Company Ltd by phone, WhatsApp, or email. Our office is at 28 Irewole Street, Opebi, Lagos. We respond to serious enquiries within one business day.";

export const metadata: Metadata = {
  title: "Contact",
  description: pageDescription,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/contact",
    type: "website",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

const whatToExpect = [
  {
    title: "We listen first",
    description:
      "Tell us what you're working toward. We won't push a property or service before understanding the brief.",
  },
  {
    title: "Reply within 1 business day",
    description:
      "Every serious enquiry gets a personal response — usually the same day, never longer than the next.",
  },
  {
    title: "Clear next steps",
    description:
      "A viewing date, a document checklist, a proposal, a quote — every conversation ends with something concrete on the table.",
  },
];

export default function ContactPage() {
  const enquiryLink = whatsappUrl(enquiryMessages.general);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk property."
        description="Serious property enquiries deserve serious answers. Whether you're buying, leasing, managing, developing, or investing — share your brief and we'll respond personally within one business day."
      />

      {/* CONTACT INFO + FORM */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Left: contact methods */}
          <div className="lg:col-span-2">
            <p className="eyebrow mb-4">Reach us directly</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2 className="text-3xl sm:text-4xl">Talk to our team.</h2>
            <p className="mt-4 text-charcoal-muted">
              Prefer not to fill in a form? Use whichever channel suits you —
              all messages reach the same team.
            </p>

            <ul className="mt-8 space-y-6">
              <li>
                <p className="text-xs uppercase tracking-widest text-gold mb-2">
                  WhatsApp
                </p>
                <a
                  href={enquiryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-navy hover:text-gold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  {siteConfig.phone}
                </a>
                <p className="text-xs text-charcoal-muted mt-1">
                  Quickest way to reach us
                </p>
              </li>

              <li>
                <p className="text-xs uppercase tracking-widest text-gold mb-2">
                  Phone
                </p>
                <a
                  href={phoneHref}
                  className="text-navy hover:text-gold transition-colors"
                >
                  {siteConfig.phone}
                </a>
                <p className="text-xs text-charcoal-muted mt-1">
                  Mon – Fri, 9:00am – 6:00pm WAT
                </p>
              </li>

              <li>
                <p className="text-xs uppercase tracking-widest text-gold mb-2">
                  Email
                </p>
                <a
                  href={emailHref}
                  className="text-navy hover:text-gold transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
                <p className="text-xs text-charcoal-muted mt-1">
                  Replied within one business day
                </p>
              </li>

              <li>
                <p className="text-xs uppercase tracking-widest text-gold mb-2">
                  Office
                </p>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group text-navy hover:text-gold transition-colors"
                >
                  <address className="not-italic">
                    {siteConfig.address.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <span className="mt-2 inline-flex items-center text-xs text-gold">
                    View on map
                    <span className="ml-1 transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-10 pt-8 border-t border-navy/10 flex flex-col sm:flex-row gap-3">
              <WhatsAppButton
                message={enquiryMessages.general}
                label="Chat on WhatsApp"
              />
              <PhoneButton variant="outline-dark" showNumber />
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Section>

      {/* WHAT TO EXPECT */}
      <Section tone="white">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">What happens next</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>A serious response to a serious enquiry.</h2>
          <p className="mt-5 text-charcoal-muted">
            We treat your time and intent with respect. Here's what to expect
            after you reach out.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-3">
          {whatToExpect.map((item, i) => (
            <div
              key={item.title}
              className="bg-cream border border-soft-gray rounded p-6 sm:p-8"
            >
              <span className="font-serif text-gold text-sm">{`0${i + 1}`}</span>
              <span className="block w-8 h-px bg-gold mt-3 mb-5" />
              <h4 className="text-lg sm:text-xl">{item.title}</h4>
              <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* TRUST / SERIOUS-ENQUIRY NOTE */}
      <Section tone="cream" spacing="compact">
        <div className="bg-navy text-cream rounded p-8 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <p className="eyebrow mb-3">A note on enquiries</p>
              <span className="block w-12 h-px bg-gold mb-5" />
              <h3 className="text-cream text-2xl sm:text-3xl">
                We're built for serious property work.
              </h3>
              <p className="mt-5 text-cream/75 leading-relaxed max-w-2xl">
                Most of our work begins with a real brief — a property to buy,
                a listing to manage, capital to invest, or a project to build.
                Tell us what you actually need, and we'll meet you with
                honesty, documentation, and proper follow-through. No
                cold-pitching, no inflated promises.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <Button variant="primary" href="/services">
                Explore our services
              </Button>
              <Button variant="outline-light" href="/properties">
                Browse properties
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
