import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

const pageTitle =
  "Nigerian Real Estate Insights — Market Notes & Buyer Guides";
const pageDescription =
  "Notes on the Nigerian real estate market — market trends, investment frameworks, and practical guides for buyers, landlords, and investors from Oriri Properties.";

export const metadata: Metadata = {
  title: "Insights",
  description: pageDescription,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/blog",
    type: "website",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

const upcomingTopics = [
  {
    category: "Market",
    title: "Lagos corridors worth watching in 2026",
    description:
      "The neighbourhoods, segments, and price levels we think matter — and the ones the headlines are overstating.",
  },
  {
    category: "Buyer guide",
    title: "Verifying a property title in Nigeria",
    description:
      "What to check, what to ask for, and the red flags that should send you walking — not negotiating.",
  },
  {
    category: "Landlord",
    title: "Pricing rent without leaving money on the table",
    description:
      "How to set rent for steady occupancy and renewals — without resorting to the discount race.",
  },
  {
    category: "Investment",
    title: "Yield or capital growth — choosing what kind of investor to be",
    description:
      "A framework for choosing between income now and growth later, and when to do both at once.",
  },
  {
    category: "Land",
    title: "Buying land outside Lagos — what to look for",
    description:
      "The infrastructure signals, growth corridors, and quiet warnings we use when we look at land ourselves.",
  },
  {
    category: "Diaspora",
    title: "Investing back home — a practical setup",
    description:
      "Power of attorney, payment routes, and the on-the-ground partners you actually need when you're not in the country.",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes on the Nigerian real estate market."
        description="Practical guides, market notes, and clear thinking for buyers, landlords, and investors. We publish less often, with more substance."
      />

      {/* COMING SOON STATUS */}
      <Section tone="cream" spacing="compact">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white border border-soft-gray rounded-sm px-4 py-2">
            <span className="block w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-xs uppercase tracking-widest text-charcoal">
              First articles in preparation
            </span>
          </div>
          <h2 className="mt-6">
            We're working on the first batch of articles.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-charcoal-muted leading-relaxed">
            Rather than rush out posts, we're drafting a small library of
            insights worth reading — pieces grounded in what we actually do
            for clients, not generic listicles. The first articles go live
            soon.
          </p>
        </div>
      </Section>

      {/* WHAT TO EXPECT */}
      <Section tone="white">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">What we'll cover</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>A preview of upcoming pieces.</h2>
          <p className="mt-5 text-charcoal-muted">
            A look at the topics we're preparing — market reads, buyer guides,
            and frameworks shaped by real client work.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcomingTopics.map((t) => (
            <article
              key={t.title}
              className="group bg-cream border border-soft-gray rounded p-6 sm:p-8 flex flex-col h-full"
            >
              <p className="text-[11px] uppercase tracking-widest text-gold">
                {t.category}
              </p>
              <span className="block w-8 h-px bg-gold mt-3 mb-5" />
              <h4 className="text-lg sm:text-xl">{t.title}</h4>
              <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                {t.description}
              </p>
              <p className="mt-6 text-xs uppercase tracking-widest text-charcoal-muted">
                Coming soon
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* NEWSLETTER / NOTIFY */}
      <Section tone="navy" spacing="compact">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">Get notified</p>
            <span className="block w-12 h-px bg-gold mb-5" />
            <h3 className="text-cream text-2xl sm:text-3xl">
              Be the first to read the first piece.
            </h3>
            <p className="mt-4 text-cream/75 leading-relaxed max-w-2xl">
              Send us a quick note and we'll let you know when articles go
              live. No newsletter cadence — just the occasional alert when
              there's something worth reading.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3 lg:items-end">
            <Button variant="primary" href="/contact">
              Notify me when articles publish
            </Button>
            <Button variant="outline-light" href="/services">
              Explore our services
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
