import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/ui/ServiceCard";
import CategoryCard from "@/components/ui/CategoryCard";
import CTASection from "@/components/ui/CTASection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import PhoneButton from "@/components/ui/PhoneButton";
import { enquiryMessages } from "@/lib/contact";
import {
  services,
  propertyCategories,
  whyChooseOriri,
} from "@/lib/site";

const categoryIconMap = {
  land: "land",
  homes: "home",
  commercial: "commercial",
  investment: "investment",
} as const;

const homeTitle =
  "Oriri Properties — Real Estate & Investment Company in Nigeria";
const homeDescription =
  "Oriri Properties and Investment Company Ltd helps individuals, families, businesses, and investors buy, lease, manage, develop, and invest in real estate across Nigeria with confidence.";

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    type: "website",
  },
  twitter: {
    title: homeTitle,
    description: homeDescription,
  },
};

export default function HomePage() {
  return (
    <>
      {/* 1 — HERO */}
      <section className="relative bg-navy text-cream overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #C8A24A 0, transparent 40%), radial-gradient(circle at 80% 60%, #C8A24A 0, transparent 35%)",
          }}
        />
        <Container size="wide" className="relative">
          <div className="py-16 sm:py-24 lg:py-32 max-w-4xl">
            <p className="eyebrow mb-5">
              Real estate · Investment · Development
            </p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h1 className="text-cream text-balance lg:leading-[1.05]">
              Secure Real Estate Opportunities Built on Trust, Value, and
              Long-Term Growth.
            </h1>
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-cream/75 leading-relaxed">
              Oriri Properties and Investment Company Ltd helps individuals,
              families, businesses, and investors buy, lease, manage, develop,
              and invest in real estate across Nigeria with confidence.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button href="/properties">View Properties</Button>
              <Button variant="outline-light" href="/contact">
                Speak With Our Team
              </Button>
            </div>

            <div className="mt-12 sm:mt-14 pt-8 border-t border-cream/10">
              <p className="text-xs uppercase tracking-widest text-cream/60 mb-3">
                What we do
              </p>
              <p className="text-sm sm:text-base text-cream/85">
                Property Sales{" "}
                <span className="text-gold mx-2">•</span>
                Leasing{" "}
                <span className="text-gold mx-2">•</span>
                Management{" "}
                <span className="text-gold mx-2">•</span>
                Investment{" "}
                <span className="text-gold mx-2">•</span>
                Development
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 2 — PROPERTY CATEGORIES */}
      <Section tone="cream">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Property categories</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>Find the right property for your goal.</h2>
            <p className="mt-5 text-charcoal-muted">
              A family home, a first office, a development site, or income on
              your capital — different goals need different properties. Start
              with the one that fits.
            </p>
          </div>
          <Button variant="ghost" href="/properties">
            View all listings →
          </Button>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {propertyCategories.map((c) => (
            <CategoryCard
              key={c.slug}
              title={c.title}
              description={c.description}
              icon={categoryIconMap[c.slug as keyof typeof categoryIconMap]}
            />
          ))}
        </div>
      </Section>

      {/* 3 — SERVICES OVERVIEW */}
      <Section tone="white">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">What we do</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>One team. The whole property cycle.</h2>
          <p className="mt-5 text-charcoal-muted">
            Sales, leasing, management, investment, development, and the
            paperwork that wraps around them. One point of contact, one set of
            standards, fewer hand-offs between firms.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard
              key={s.slug}
              number={`0${i + 1}`}
              title={s.title}
              summary={s.summary}
              href={`/services#${s.slug}`}
            />
          ))}
        </div>
      </Section>

      {/* 4 — ABOUT PREVIEW */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">About Oriri</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>Nigerian real estate, run with discipline.</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base sm:text-lg text-charcoal leading-relaxed">
              We're a Nigerian real estate firm working across the full
              property cycle — sales, leasing, management, development, and
              investment. Our clients include first-time buyers, families,
              businesses, expat owners, and capital partners building
              portfolios.
            </p>
            <p className="mt-5 text-base text-charcoal-muted leading-relaxed">
              The constant across every brief is the same: protect your
              interests, get the paperwork right, and make every step
              understandable before we ask you to commit to it.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8 border-t border-navy/10 pt-8">
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-navy">
                  Verified
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-charcoal-muted">
                  Documentation
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-navy">
                  Full-cycle
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-charcoal-muted">
                  Property service
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-navy">
                  Nigeria
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-charcoal-muted">
                  Locally based
                </p>
              </div>
            </div>

            <div className="mt-10">
              <Button variant="outline" href="/about">
                Learn more about us
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 5 — PROPERTY MANAGEMENT */}
      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-4">Property Management</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2 className="text-cream">
              Protect Your Property. Improve Returns. Reduce Stress.
            </h2>
            <p className="mt-6 text-cream/75 leading-relaxed">
              Owning property shouldn't feel like a second job. Tenants, rent
              collection, maintenance, compliance, monthly reporting — we
              handle the lot so your asset earns without filling your calendar.
            </p>
            <div className="mt-8">
              <Button variant="primary" href="/property-management">
                Explore property management
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ul className="grid gap-3 sm:gap-4">
              {[
                "Tenant sourcing & screening",
                "Rent collection & remittance",
                "Routine & emergency maintenance",
                "Compliance & documentation",
                "Transparent monthly reporting",
                "Asset performance reviews",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 bg-navy-soft/60 border border-cream/10 rounded p-4 sm:p-5"
                >
                  <span className="mt-1.5 block w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                  <span className="text-sm sm:text-base text-cream">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 6 — INVESTMENT */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {[
                { value: "Curated", label: "Opportunities" },
                { value: "Transparent", label: "Terms" },
                { value: "Researched", label: "Markets" },
                { value: "Long-term", label: "Value" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white border border-soft-gray rounded p-5 sm:p-6 shadow-card"
                >
                  <p className="font-serif text-xl sm:text-2xl text-navy">
                    {s.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-widest text-charcoal-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="eyebrow mb-4">Investment</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>Real Estate Investment Support for Long-Term Value.</h2>
            <p className="mt-6 text-charcoal-muted leading-relaxed">
              Researched opportunities, transparent underwriting, and the
              ongoing stewardship that turns a deal into a return. We optimise
              for compounding capital — not for short-term yield charts that
              don't repeat.
            </p>
            <div className="mt-8">
              <Button variant="outline" href="/investment">
                Explore investment opportunities
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 7 — WHY CHOOSE ORIRI */}
      <Section tone="white">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Why Oriri</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>Why our clients come back.</h2>
          <p className="mt-5 text-charcoal-muted">
            Real estate is a serious commitment — and a long-term relationship.
            Here's what tends to keep clients with us beyond the first deal.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseOriri.map((item, i) => (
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

          <div className="bg-navy text-cream rounded p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="eyebrow mb-3">Ready when you are</p>
              <span className="block w-8 h-px bg-gold mb-5" />
              <h4 className="text-cream text-lg sm:text-xl">
                A team that listens before it advises.
              </h4>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center text-sm text-gold hover:text-cream"
            >
              Start a conversation
              <span className="ml-2 transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </Section>

      {/* 8 — QUICK ACTIONS */}
      <Section tone="cream">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Get in touch</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>Three ways to take the next step.</h2>
          <p className="mt-5 text-charcoal-muted">
            Pick the channel that suits you. Each one reaches the same team —
            and gets a personal response within one business day.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-3">
          <div className="bg-white border border-soft-gray rounded p-6 sm:p-8 shadow-card flex flex-col">
            <p className="eyebrow">Book an inspection</p>
            <span className="block w-8 h-px bg-gold mt-3 mb-5" />
            <h4 className="text-lg sm:text-xl">See it in person.</h4>
            <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
              Walk a property, ask the awkward questions, and review the
              documents on-site with an advisor.
            </p>
            <div className="mt-6">
              <WhatsAppButton
                message={enquiryMessages.inspection()}
                label="Book Inspection"
                fullWidth
              />
            </div>
          </div>

          <div className="bg-navy text-cream rounded p-6 sm:p-8 flex flex-col border border-gold/30">
            <p className="eyebrow text-gold">Speak with our team</p>
            <span className="block w-8 h-px bg-gold mt-3 mb-5" />
            <h4 className="text-cream text-lg sm:text-xl">
              Talk it through first.
            </h4>
            <p className="mt-3 text-sm text-cream/75 leading-relaxed flex-1">
              Brief us in a short call. We&apos;ll listen, ask the right
              questions, and propose clear next steps.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button href="/contact" fullWidth>
                Speak With Our Team
              </Button>
              <PhoneButton
                variant="outline-light"
                showNumber
                fullWidth
              />
            </div>
          </div>

          <div className="bg-white border border-soft-gray rounded p-6 sm:p-8 shadow-card flex flex-col">
            <p className="eyebrow">For owners</p>
            <span className="block w-8 h-px bg-gold mt-3 mb-5" />
            <h4 className="text-lg sm:text-xl">List your property.</h4>
            <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
              Photography, listing copy, outreach to qualified prospects, and
              the paperwork to close — handled.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button variant="outline" href="/properties" fullWidth>
                List Your Property
              </Button>
              <WhatsAppButton
                message={enquiryMessages.listProperty}
                label="List via WhatsApp"
                variant="outline-dark"
                fullWidth
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 9 — FINAL CTA */}
      <CTASection
        eyebrow="Get started"
        title="Looking to Buy, Sell, Lease, Manage, or Invest in Property?"
        description="Tell us what you're working toward. Our advisors will help you take the next step with clarity and confidence."
        primaryCta={{ label: "Talk to Oriri Properties", href: "/contact" }}
        secondaryCta={{ label: "View properties", href: "/properties" }}
      />
    </>
  );
}
