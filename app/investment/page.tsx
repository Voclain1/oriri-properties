import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import CTASection from "@/components/ui/CTASection";

const pageTitle =
  "Real Estate Investment in Nigeria — Opportunities & Portfolio Support";
const pageDescription =
  "Real estate investment opportunities in Nigeria, with researched deals, transparent underwriting, and ongoing portfolio support. For individuals, diaspora investors, family offices, and institutional partners.";

export const metadata: Metadata = {
  title: "Investment",
  description: pageDescription,
  alternates: { canonical: "/investment" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/investment",
    type: "website",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

const whyInvest = [
  {
    title: "Researched opportunities",
    description:
      "We won't bring you a deal we wouldn't write a cheque for ourselves. Each opportunity arrives with the work behind it — not a brochure.",
  },
  {
    title: "Transparent underwriting",
    description:
      "Assumptions stated, sensitivities run, risks called out on the first page. You see what we see before you decide.",
  },
  {
    title: "Long-term focus",
    description:
      "We optimise for steady income and compounding capital growth — not for the chart that looks best on a one-page teaser.",
  },
  {
    title: "Ongoing partnership",
    description:
      "Closing is the start of the work, not the end. We stay involved through management, performance reviews, and eventual exit.",
  },
];

const opportunityTypes = [
  {
    title: "Income-Generating Assets",
    description:
      "Operational properties producing rental income — apartments, serviced units, retail, and office.",
    pillars: ["Cash yield", "Hold-and-improve", "Stable returns"],
  },
  {
    title: "Development Plays",
    description:
      "Ground-up builds and value-add renovations targeting capital uplift on completion or stabilisation.",
    pillars: ["Capital growth", "Construction risk", "Higher upside"],
  },
  {
    title: "Land Banking",
    description:
      "Strategic land in growth corridors held for medium-to-long term appreciation as infrastructure follows.",
    pillars: ["Long horizon", "Low operating cost", "Patient capital"],
  },
  {
    title: "Shortlet & Serviced Portfolios",
    description:
      "Operational shortlet and serviced apartment portfolios in high-demand urban locations.",
    pillars: ["Higher yield", "Active management", "Operational lift"],
  },
];

const approach = [
  {
    step: "01",
    title: "Brief & profile",
    description:
      "We start with your goal, capital, time horizon, and risk appetite — then design around those.",
  },
  {
    step: "02",
    title: "Sourcing & screening",
    description:
      "We surface opportunities that fit, each pre-screened for title, location, and economic logic.",
  },
  {
    step: "03",
    title: "Underwriting & terms",
    description:
      "We share the model, assumptions, and risks — and structure the transaction with proper documentation.",
  },
  {
    step: "04",
    title: "Execution & stewardship",
    description:
      "Close, manage, and review. We stay involved across the lifecycle and through to exit.",
  },
];

const investorTypes = [
  {
    title: "First-time investors",
    description:
      "Professionals making their first real estate move — patient, education-friendly support.",
  },
  {
    title: "Diaspora & expatriates",
    description:
      "Nigerians abroad investing back home — we act as eyes, hands, and the local accountability that makes remote ownership work.",
  },
  {
    title: "Family offices",
    description:
      "Allocations into real estate with clear reporting and stewardship to match family-office standards.",
  },
  {
    title: "Institutional partners",
    description:
      "Co-investment, JV structures, and bespoke vehicles for partners with larger ticket sizes.",
  },
];

export default function InvestmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Investment"
        title="Real estate investment built for long-term value."
        description="We help investors enter the Nigerian real estate market with researched opportunities, clear underwriting, and the ongoing support to make it work."
      />

      {/* WHY INVEST WITH ORIRI */}
      <Section tone="cream">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Why invest with Oriri</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>Disciplined investing in a market that rewards it.</h2>
          <p className="mt-5 text-charcoal-muted">
            Nigerian real estate offers real opportunity — and real risk. Our
            job is to bring you the first while taking the second seriously.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyInvest.map((item, i) => (
            <div
              key={item.title}
              className="bg-white border border-soft-gray rounded p-6 sm:p-8 shadow-card transition-all duration-300 hover:border-gold/40 hover:shadow-card-hover"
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

      {/* OPPORTUNITY TYPES */}
      <Section tone="white">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Opportunity types</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>Four structures we work with most.</h2>
          <p className="mt-5 text-charcoal-muted">
            Each one suits a different combination of capital, time horizon,
            and risk appetite. We help you choose the right fit before we
            choose the asset.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {opportunityTypes.map((t) => (
            <div
              key={t.title}
              className="bg-cream border border-soft-gray rounded p-6 sm:p-8 lg:p-10"
            >
              <h4 className="text-xl sm:text-2xl">{t.title}</h4>
              <p className="mt-3 text-charcoal-muted leading-relaxed">
                {t.description}
              </p>
              <div className="mt-6 pt-6 border-t border-navy/10 flex flex-wrap gap-2">
                {t.pillars.map((p) => (
                  <span
                    key={p}
                    className="text-[11px] uppercase tracking-widest text-gold border border-gold/40 rounded-sm px-3 py-1"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* OUR APPROACH */}
      <Section tone="navy">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Our approach</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2 className="text-cream">A repeatable, four-step process.</h2>
          <p className="mt-5 text-cream/75">
            The same discipline whether the ticket is ₦20 million or ₦2
            billion.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((a, i) => (
            <div key={a.step}>
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-gold text-2xl sm:text-3xl">
                  {a.step}
                </span>
                {i < approach.length - 1 && (
                  <span className="hidden lg:block flex-1 h-px bg-gold/30" />
                )}
              </div>
              <span className="block w-8 h-px bg-gold mt-3 mb-5" />
              <h4 className="text-lg sm:text-xl text-cream">{a.title}</h4>
              <p className="mt-3 text-sm text-cream/70 leading-relaxed">
                {a.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* WHO WE WORK WITH */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Who we work with</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>From first-timer to institutional.</h2>
            <p className="mt-5 text-charcoal-muted leading-relaxed">
              Our investors come in different sizes and stages — but they
              share an expectation of clarity, discipline, and steady
              follow-through.
            </p>
            <div className="mt-8">
              <Button href="/contact">Speak to the investment team</Button>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {investorTypes.map((it) => (
              <div
                key={it.title}
                className="bg-white border border-soft-gray rounded p-6"
              >
                <h5 className="text-base sm:text-lg text-navy">{it.title}</h5>
                <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                  {it.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* RISK NOTE */}
      <Section tone="white" spacing="compact" containerSize="narrow">
        <div className="border-l-2 border-gold pl-6 sm:pl-8">
          <p className="eyebrow mb-2">A note on returns</p>
          <p className="text-sm sm:text-base text-charcoal leading-relaxed">
            All real estate investment carries risk. Past performance and
            projected returns are not guarantees. We share assumptions and
            sensitivities openly so you can make decisions with full context —
            and we'll always tell you when an opportunity isn't the right fit.
          </p>
        </div>
      </Section>

      {/* CTA */}
      <CTASection
        eyebrow="Get started"
        title="Ready to deploy capital into Nigerian real estate?"
        description="Share your brief — capital, horizon, and goals. We'll come back with structured options and a clear next step."
        primaryCta={{ label: "Request a call", href: "/contact" }}
        secondaryCta={{ label: "View properties", href: "/properties" }}
      />
    </>
  );
}
