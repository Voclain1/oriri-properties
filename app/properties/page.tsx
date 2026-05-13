import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import PropertyGrid from "@/components/ui/PropertyGrid";
import PropertyCard from "@/components/ui/PropertyCard";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import PhoneButton from "@/components/ui/PhoneButton";
import { enquiryMessages } from "@/lib/contact";
import { getFeaturedProperties } from "@/lib/properties";

const pageTitle =
  "Properties for Sale & Lease in Nigeria — Land, Homes, Commercial & Investment";
const pageDescription =
  "Browse verified land for sale, homes and apartments, commercial properties, and investment opportunities across Nigeria. Each listing reviewed for documentation and title.";

export const metadata: Metadata = {
  title: "Properties",
  description: pageDescription,
  alternates: { canonical: "/properties" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/properties",
    type: "website",
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
};

export default function PropertiesPage() {
  const featured = getFeaturedProperties(4);

  return (
    <>
      <PageHero
        eyebrow="Listings"
        title="Verified properties across Nigeria."
        description="Land, residential, commercial, and investment opportunities — each reviewed for documentation and title before it reaches this page."
      />

      {/* FEATURED */}
      {featured.length > 0 && (
        <Section tone="cream">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Featured</p>
              <span className="block w-12 h-px bg-gold mb-6" />
              <h2>Selected opportunities, hand-picked.</h2>
              <p className="mt-4 text-charcoal-muted">
                A short list of properties we&apos;d put in front of family —
                across land, residential, commercial, and investment.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <PropertyCard
                key={p.id}
                title={p.title}
                location={p.location}
                price={p.price}
                type={p.type}
                status={p.status}
                category={p.category}
                bedrooms={p.bedrooms}
                bathrooms={p.bathrooms}
                size={p.size}
                image={p.image}
                href={`/properties/${p.slug}`}
              />
            ))}
          </div>
        </Section>
      )}

      {/* ALL LISTINGS — filterable */}
      <Section tone="white">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="eyebrow mb-4">All listings</p>
          <span className="block w-12 h-px bg-gold mb-6" />
          <h2>Browse the full set.</h2>
          <p className="mt-4 text-charcoal-muted">
            Filter by category, scan the details, and request a property pack
            on anything that fits.
          </p>
        </div>
        <PropertyGrid />
      </Section>

      {/* WHATSAPP / ENQUIRY STRIP */}
      <section className="bg-white border-y border-soft-gray">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="py-10 sm:py-12 grid gap-6 lg:grid-cols-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-3">Have a question about a listing?</p>
              <h3 className="text-2xl sm:text-3xl">
                Speak to an advisor — by phone, email, or WhatsApp.
              </h3>
              <p className="mt-3 text-charcoal-muted">
                Ask for full property details, inspection times, or
                documentation status — we'll respond personally. No pressure,
                no spam.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3 lg:justify-end">
              <WhatsAppButton
                message={enquiryMessages.inspection()}
                label="Book Inspection"
              />
              <PhoneButton variant="outline-dark" />
              <Button variant="outline" href="/contact">
                Send enquiry
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* LIST YOUR PROPERTY */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">For owners and developers</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>List your property with Oriri.</h2>
            <p className="mt-5 text-charcoal-muted text-base sm:text-lg leading-relaxed max-w-2xl">
              Photography, listing copy, outreach to qualified buyers and
              tenants, viewings, and the paperwork that closes a deal — we
              handle each piece so your property moves on the right terms,
              not just any terms.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2 max-w-2xl">
              {[
                "Verified listing with title review",
                "Professional media and copy",
                "Outreach to qualified prospects",
                "Inspections and offer handling",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-charcoal"
                >
                  <span className="mt-1.5 block w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Button href="/contact">List Your Property</Button>
              <WhatsAppButton
                message={enquiryMessages.listProperty}
                label="List via WhatsApp"
                variant="outline-dark"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-soft-gray rounded p-6 sm:p-8 shadow-card">
              <p className="eyebrow mb-3">What we'll need</p>
              <span className="block w-12 h-px bg-gold mb-5" />
              <ul className="space-y-4 text-sm text-charcoal">
                <li>
                  <p className="font-medium text-navy">Property details</p>
                  <p className="text-charcoal-muted mt-1">
                    Type, location, size, and condition.
                  </p>
                </li>
                <li>
                  <p className="font-medium text-navy">Title documents</p>
                  <p className="text-charcoal-muted mt-1">
                    C of O, deed, survey, or other ownership documentation.
                  </p>
                </li>
                <li>
                  <p className="font-medium text-navy">Asking price or rent</p>
                  <p className="text-charcoal-muted mt-1">
                    Your target, and any flexibility on terms.
                  </p>
                </li>
                <li>
                  <p className="font-medium text-navy">Contact preference</p>
                  <p className="text-charcoal-muted mt-1">
                    Email, phone, or WhatsApp — whichever works best.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <section className="bg-navy text-cream">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="py-12 sm:py-16 lg:py-24 text-center">
            <p className="eyebrow mb-4">Looking for something specific?</p>
            <span className="block w-12 h-px bg-gold mx-auto mb-6" />
            <h2 className="text-cream max-w-3xl mx-auto">
              Off-market opportunities, custom briefs, and larger enquiries.
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-cream/75 text-base sm:text-lg">
              Not every listing sits on the public site. Tell us what you're
              looking for — corridor, size, budget, timeline — and we'll come
              back with options that match, including the quiet ones.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button href="/contact">Send a property brief</Button>
              <WhatsAppButton
                message="Hello Oriri Properties, I have a property brief I'd like to share."
                label="Chat on WhatsApp"
                variant="outline-light"
              />
              <PhoneButton variant="outline-light" showNumber />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
