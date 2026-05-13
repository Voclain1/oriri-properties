import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import CTASection from "@/components/ui/CTASection";

const pageTitle = "About Oriri Properties — Real Estate Company in Nigeria";
const pageDescription =
  "Oriri Properties and Investment Company Ltd is a Nigerian real estate firm covering sales, leasing, management, development, and investment. Built on verified documentation, honest counsel, and long-term partnership.";

export const metadata: Metadata = {
  title: "About Us",
  description: pageDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/about",
    type: "website",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

const whatWeDo = [
  {
    title: "Property Sales & Leasing",
    summary:
      "Residential, commercial, and retail transactions with verified documentation.",
  },
  {
    title: "Property Management",
    summary:
      "Tenancy, maintenance, compliance, and reporting for owners and landlords.",
  },
  {
    title: "Real Estate Investment",
    summary:
      "Researched opportunities with clear underwriting and long-term focus.",
  },
  {
    title: "Land & Development",
    summary:
      "Acquisition, due diligence, and turnkey property development.",
  },
];

const audiences = [
  {
    title: "Individuals",
    description:
      "First-time buyers and professionals securing a home or first asset.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
      </svg>
    ),
  },
  {
    title: "Families",
    description:
      "Long-term homes, generational property planning, and inheritance support.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="8" cy="9" r="3" />
        <circle cx="16" cy="9" r="3" />
        <path d="M2 21c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M10 21c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      </svg>
    ),
  },
  {
    title: "Businesses",
    description:
      "Offices, retail space, and commercial facilities sized to your operations.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16" />
        <path d="M15 9h4a1 1 0 0 1 1 1v11" />
        <path d="M4 21h16" />
        <path d="M8 8h3M8 12h3M8 16h3" />
      </svg>
    ),
  },
  {
    title: "Investors",
    description:
      "Capital partners and portfolios seeking income and long-term value.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M14 7h7v7" />
      </svg>
    ),
  },
];

const values = [
  {
    title: "Integrity",
    description:
      "We tell clients what we know, what we don't, and what we'd do in their position. Honest advice over closed deals.",
  },
  {
    title: "Diligence",
    description:
      "Every title, survey, and document is verified before we recommend a transaction. We don't move fast on weak ground.",
  },
  {
    title: "Clarity",
    description:
      "Plain language, written terms, and clear expectations at every stage. Property decisions are too important to be vague.",
  },
  {
    title: "Partnership",
    description:
      "The work doesn't stop at closing. We build long relationships with owners, tenants, investors, and developers — and keep showing up well after the deal.",
  },
  {
    title: "Local Insight",
    description:
      "We work in this market every week. That means knowing which titles raise questions, which corridors are quietly growing, and which authorities actually respond.",
  },
  {
    title: "Stewardship",
    description:
      "When you trust us with an asset or capital, we treat it with the same care we would treat our own.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Nigerian real estate and investment company built on trust and discipline."
        description="Oriri Properties and Investment Company Ltd helps individuals, families, businesses, and investors navigate property with clarity, professionalism, and long-term thinking."
      />

      {/* COMPANY OVERVIEW */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Company overview</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>Property work, done with care.</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base sm:text-lg text-charcoal leading-relaxed">
              Oriri Properties and Investment Company Ltd is a Nigerian real
              estate firm covering the full property lifecycle — from sales and
              leasing to management, development, and investment. We were
              established to bring structure, transparency, and steady
              professionalism to a market where clients often need it most.
            </p>
            <p className="mt-5 text-base text-charcoal-muted leading-relaxed">
              Our work spans residential, commercial, and land assets. We act
              for end-users buying their first property, families planning
              long-term, businesses seeking the right premises, and investors
              looking for opportunities that hold up under scrutiny. Whatever
              the brief, our approach is the same: verify, advise, and follow
              through.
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
          </div>
        </div>
      </Section>

      {/* MISSION & VISION */}
      <Section tone="white">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="bg-cream border border-soft-gray rounded p-8 sm:p-10">
            <p className="eyebrow mb-4">Our mission</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h3 className="text-2xl sm:text-3xl">
              To make property in Nigeria accessible, verifiable, and rewarding.
            </h3>
            <p className="mt-5 text-charcoal-muted leading-relaxed">
              We guide every client through clear, honest, and well-documented
              transactions — and stay with them after the deal is done. Our
              measure of success is whether clients return and refer us to the
              people they trust.
            </p>
          </div>

          <div className="bg-navy text-cream rounded p-8 sm:p-10">
            <p className="eyebrow mb-4">Our vision</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h3 className="text-2xl sm:text-3xl text-cream">
              To be a real estate partner Nigerians trust for the long term.
            </h3>
            <p className="mt-5 text-cream/75 leading-relaxed">
              Across buying, leasing, managing, developing, and investing — we
              want to be the firm that clients name when someone asks them who
              handles their property well.
            </p>
          </div>
        </div>
      </Section>

      {/* WHAT WE DO */}
      <Section tone="cream">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">What we do</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>One team, the full property cycle.</h2>
            <p className="mt-5 text-charcoal-muted">
              We've kept our scope deliberate. Rather than chase every
              trending service, we focus on doing the work that genuinely
              compounds for owners and investors over time.
            </p>
          </div>
          <Button variant="ghost" href="/services">
            See all services →
          </Button>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whatWeDo.map((item, i) => (
            <div
              key={item.title}
              className="bg-white border border-soft-gray rounded p-6 sm:p-8 shadow-card"
            >
              <span className="font-serif text-gold text-sm">{`0${i + 1}`}</span>
              <span className="block w-8 h-px bg-gold mt-3 mb-5" />
              <h4 className="text-lg sm:text-xl">{item.title}</h4>
              <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* WHO WE SERVE */}
      <Section tone="white">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Who we serve</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>Built for the people behind every property decision.</h2>
          <p className="mt-5 text-charcoal-muted">
            A first home, a steady rental, office space, a development site, a
            long-term investment — different goals, but the same expectation:
            do the work properly and explain it as you go.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <div
              key={a.title}
              className="bg-cream border border-soft-gray rounded p-6 sm:p-8"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 text-gold mb-5">
                {a.icon}
              </div>
              <h4 className="text-lg sm:text-xl">{a.title}</h4>
              <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                {a.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* OUR VALUES */}
      <Section tone="cream">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Our values</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>The principles behind how we work.</h2>
          <p className="mt-5 text-charcoal-muted">
            These aren't slogans — they're the rules we use to decide what to
            take on, who to work with, and how to handle a client's interests.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="bg-white border border-soft-gray rounded p-6 sm:p-8 shadow-card"
            >
              <span className="font-serif text-gold text-sm">{`0${i + 1}`}</span>
              <span className="block w-8 h-px bg-gold mt-3 mb-5" />
              <h4 className="text-lg sm:text-xl">{v.title}</h4>
              <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <CTASection
        eyebrow="Speak with our team"
        title="Have a property question or a brief to share?"
        description="Tell us what you're working toward. We'll listen first and offer clear, honest guidance — no pressure."
        primaryCta={{ label: "Contact us", href: "/contact" }}
        secondaryCta={{ label: "Explore our services", href: "/services" }}
      />
    </>
  );
}
