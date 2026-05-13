import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import CTASection from "@/components/ui/CTASection";
import { services } from "@/lib/site";

const pageTitle =
  "Real Estate Services in Nigeria — Sales, Leasing, Management & Development";
const pageDescription =
  "Property sales and leasing, property management, real estate investment, land acquisition and development, construction, facility management, marketing, and permits support — across Nigeria.";

export const metadata: Metadata = {
  title: "Services",
  description: pageDescription,
  alternates: { canonical: "/services" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/services",
    type: "website",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Real estate services across Nigeria, from first viewing to resale."
        description="One team, one set of standards across the property cycle. Every service rests on the same three things: clear advice, verified documentation, and follow-through that lasts past the closing date."
      />

      {/* QUICK NAVIGATION */}
      <Section tone="cream" spacing="compact">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Overview</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2 className="text-3xl sm:text-4xl">
              Nine services. One standard of work.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg text-charcoal leading-relaxed">
              A first home, an office lease, a development site, a managed
              portfolio — each gets the same attention to detail and the same
              honesty about what's involved. Use the list below to jump to
              what you need.
            </p>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-2">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <Link
                    href={`#${s.slug}`}
                    className="group flex items-baseline gap-3 text-sm text-charcoal hover:text-navy"
                  >
                    <span className="font-serif text-gold w-6 flex-shrink-0">{`0${i + 1}`}</span>
                    <span className="border-b border-transparent group-hover:border-gold pb-0.5">
                      {s.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* SERVICE DETAIL ROWS */}
      <section className="bg-white">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-6xl">
          <ul className="divide-y divide-soft-gray">
            {services.map((s, i) => {
              const reverse = i % 2 === 1;
              return (
                <li
                  key={s.slug}
                  id={s.slug}
                  className="scroll-mt-24 py-14 sm:py-16 lg:py-20"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-start">
                    {/* Left column — number + title + CTA */}
                    <div
                      className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}
                    >
                      <p className="font-serif text-gold text-sm">
                        {`0${i + 1}`} <span className="text-charcoal-muted">/ {String(services.length).padStart(2, "0")}</span>
                      </p>
                      <span className="block w-12 h-px bg-gold mt-3 mb-5" />
                      <h3 className="text-2xl sm:text-3xl">{s.title}</h3>
                      <p className="mt-4 text-charcoal-muted text-sm sm:text-base">
                        {s.summary}
                      </p>
                      <div className="mt-6">
                        <Button
                          variant="outline"
                          size="sm"
                          href={s.cta.href}
                        >
                          {s.cta.label}
                        </Button>
                      </div>
                    </div>

                    {/* Right column — description + who it's for */}
                    <div
                      className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}
                    >
                      <p className="text-base sm:text-lg text-charcoal leading-relaxed">
                        {s.description}
                      </p>

                      <div className="mt-6 bg-cream border border-soft-gray rounded p-5 sm:p-6">
                        <p className="text-[11px] uppercase tracking-widest text-gold mb-2">
                          Who it's for
                        </p>
                        <p className="text-sm sm:text-base text-charcoal">
                          {s.whoFor}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* CROSS-LINK NOTE */}
      <Section tone="cream" spacing="compact">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-3">Not sure which service fits?</p>
            <span className="block w-12 h-px bg-gold mb-5" />
            <h3 className="text-2xl sm:text-3xl">
              Tell us your situation. We'll point you to the right team.
            </h3>
            <p className="mt-4 text-charcoal-muted max-w-2xl">
              Many briefs cut across more than one service. A short
              conversation usually saves a lot of back-and-forth.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Button href="/contact">Speak with our team</Button>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <CTASection
        eyebrow="Get started"
        title="Have a property brief, project, or investment to discuss?"
        description="Send us the details. We respond within one business day with clear next steps."
        primaryCta={{ label: "Contact Oriri Properties", href: "/contact" }}
        secondaryCta={{ label: "View properties", href: "/properties" }}
      />
    </>
  );
}
