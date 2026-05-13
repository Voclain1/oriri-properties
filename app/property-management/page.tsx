import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import CTASection from "@/components/ui/CTASection";

const pageTitle =
  "Property Management in Nigeria — Tenancy, Maintenance & Reporting";
const pageDescription =
  "Professional property management in Nigeria. Tenant sourcing, rent collection, maintenance, compliance, and clear monthly reporting for landlords, expatriate owners, and investors.";

export const metadata: Metadata = {
  title: "Property Management",
  description: pageDescription,
  alternates: { canonical: "/property-management" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/property-management",
    type: "website",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

const whatWeHandle = [
  {
    title: "Tenant sourcing & screening",
    description:
      "We find qualified tenants and verify their background, references, and ability to pay — protecting your asset from day one.",
  },
  {
    title: "Rent collection & remittance",
    description:
      "Predictable monthly remittance to your account, with clear records and follow-up on any late payments.",
  },
  {
    title: "Routine maintenance",
    description:
      "Scheduled servicing of plumbing, electrical, generators, and structural elements to keep the property in shape.",
  },
  {
    title: "Emergency response",
    description:
      "A first responder for leaks, outages, and incidents — we triage, fix, and report so you don't have to fly in.",
  },
  {
    title: "Compliance & paperwork",
    description:
      "Tenancy agreements, renewals, statutory filings, and documentation handled to the letter.",
  },
  {
    title: "Monthly reporting",
    description:
      "A short, readable monthly report — income, expenses, occupancy, and anything you should know.",
  },
];

const tiers = [
  {
    name: "Essential",
    summary:
      "For owners with a single property who want the basics done well.",
    features: [
      "Tenant sourcing & screening",
      "Rent collection & remittance",
      "Routine maintenance coordination",
      "Annual tenancy renewal",
      "Quarterly reporting",
    ],
    cta: { label: "Discuss Essential", href: "/contact" },
  },
  {
    name: "Premium",
    summary:
      "For landlords with multiple units who need active, hands-on management.",
    features: [
      "Everything in Essential",
      "Dedicated property manager",
      "24/7 emergency response",
      "Vendor management & oversight",
      "Monthly performance reports",
      "Annual property condition review",
    ],
    cta: { label: "Discuss Premium", href: "/contact" },
    highlighted: true,
  },
  {
    name: "Bespoke",
    summary:
      "For investors, expatriates, and portfolios with custom requirements.",
    features: [
      "Everything in Premium",
      "Custom reporting cadence",
      "Renovation & capital project oversight",
      "Tax-ready financial statements",
      "Portfolio performance reviews",
      "Direct line to leadership",
    ],
    cta: { label: "Discuss Bespoke", href: "/contact" },
  },
];

const process = [
  {
    step: "01",
    title: "Property review",
    description:
      "We inspect the property, review documentation, and benchmark realistic rental performance.",
  },
  {
    step: "02",
    title: "Onboarding & handover",
    description:
      "We agree the scope, sign the management agreement, and take over operations cleanly.",
  },
  {
    step: "03",
    title: "Tenancy & operations",
    description:
      "We source tenants, run the day-to-day, and act as the single point of contact for everything.",
  },
  {
    step: "04",
    title: "Reporting & review",
    description:
      "You get a clear monthly report, scheduled reviews, and an honest view of how your asset is performing.",
  },
];

export default function PropertyManagementPage() {
  return (
    <>
      <PageHero
        eyebrow="Property Management"
        title="Own with confidence. We handle the rest."
        description="Professional property management for landlords, expatriate owners, and investors who want their asset to perform without consuming their time."
      />

      {/* WHY OUR MANAGEMENT */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Why our management</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>Protect your property. Improve returns. Reduce stress.</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base sm:text-lg text-charcoal leading-relaxed">
              Owning property shouldn't feel like a second job. We act as a
              professional landlord on your behalf — sourcing the right
              tenants, maintaining the property to a real standard, and
              reporting back in plain language. The aim is simple: your asset
              performs, and you don't have to chase anyone to make it happen.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 border-t border-navy/10 pt-8">
              <div>
                <p className="font-serif text-3xl text-navy">Transparent</p>
                <p className="mt-2 text-xs uppercase tracking-widest text-charcoal-muted">
                  Monthly reporting
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-navy">Responsive</p>
                <p className="mt-2 text-xs uppercase tracking-widest text-charcoal-muted">
                  Single point of contact
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* WHAT WE HANDLE */}
      <Section tone="white">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">What we handle</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>The full day-to-day — handled.</h2>
          <p className="mt-5 text-charcoal-muted">
            We don't cherry-pick the easy bits. The scope below is the
            standard for every property under our management, before we even
            discuss tier.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whatWeHandle.map((item, i) => (
            <div
              key={item.title}
              className="bg-cream border border-soft-gray rounded p-6 sm:p-8 transition-all duration-300 hover:border-gold/40 hover:shadow-card-hover"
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

      {/* OUR PROCESS */}
      <Section tone="cream">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Our process</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>From handover to monthly rhythm.</h2>
          <p className="mt-5 text-charcoal-muted">
            A clear, four-step onboarding so you know exactly what's
            happening — and when.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <div key={p.step} className="relative">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-gold text-2xl sm:text-3xl">
                  {p.step}
                </span>
                {i < process.length - 1 && (
                  <span className="hidden lg:block flex-1 h-px bg-gold/30" />
                )}
              </div>
              <span className="block w-8 h-px bg-gold mt-3 mb-5" />
              <h4 className="text-lg sm:text-xl">{p.title}</h4>
              <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* SERVICE TIERS */}
      <Section tone="white">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Service tiers</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>Pick the level that fits your portfolio.</h2>
          <p className="mt-5 text-charcoal-muted">
            Three structured tiers, with the flexibility to tailor. Final
            pricing depends on property type, location, and scope — we'll
            quote after the initial review.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded p-8 sm:p-10 transition-all duration-300 ${
                tier.highlighted
                  ? "bg-navy text-cream border border-gold shadow-soft"
                  : "bg-cream border border-soft-gray"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-8 bg-gold text-navy text-[10px] uppercase tracking-widest px-3 py-1 rounded-sm">
                  Most chosen
                </span>
              )}
              <p
                className={`eyebrow ${tier.highlighted ? "text-gold" : ""}`}
              >
                {tier.name}
              </p>
              <span
                className={`block w-8 h-px mt-3 mb-5 ${
                  tier.highlighted ? "bg-gold" : "bg-gold"
                }`}
              />
              <p
                className={`text-base leading-relaxed ${
                  tier.highlighted ? "text-cream/85" : "text-charcoal"
                }`}
              >
                {tier.summary}
              </p>

              <ul className="mt-6 space-y-3 flex-1">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-3 text-sm ${
                      tier.highlighted ? "text-cream/85" : "text-charcoal"
                    }`}
                  >
                    <span className="mt-1.5 block w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  variant={tier.highlighted ? "primary" : "outline"}
                  href={tier.cta.href}
                  fullWidth
                >
                  {tier.cta.label}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <CTASection
        eyebrow="Hand it over"
        title="Ready to stop managing your property yourself?"
        description="Send us a few details about the property — we'll review it and propose the right level of management, with a clear scope and quote."
        primaryCta={{ label: "Request a quote", href: "/contact" }}
        secondaryCta={{ label: "See all services", href: "/services" }}
      />
    </>
  );
}
