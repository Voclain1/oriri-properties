import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import PhoneButton from "@/components/ui/PhoneButton";
import PropertyEnquiryForm from "@/components/ui/PropertyEnquiryForm";
import PropertyCard from "@/components/ui/PropertyCard";
import {
  categoryLabels,
  getPropertyBySlug,
  getSimilarProperties,
  properties,
  type PropertyCategory,
} from "@/lib/properties";
import { contactConfig, emailHref, enquiryMessages } from "@/lib/contact";

type Params = { slug: string };
type PageProps = { params: Promise<Params> };

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Property not found" };
  const title = `${property.title} — ${property.location}`;
  return {
    title,
    description: property.shortDescription,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title,
      description: property.shortDescription,
      url: `/properties/${property.slug}`,
      type: "website",
    },
    twitter: { title, description: property.shortDescription },
  };
}

const categoryIcons: Record<PropertyCategory, React.ReactNode> = {
  land: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18h18" />
      <path d="M5 18l3-8 4 5 3-3 4 6" />
      <path d="M3 21h18" />
    </svg>
  ),
  residential: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
  commercial: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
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
  investment: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M14 7h7v7" />
    </svg>
  ),
};

function ImagePlaceholder({
  category,
  label,
  aspect = "aspect-[16/9]",
  iconClassName = "w-20 h-20 sm:w-24 sm:h-24",
}: {
  category: PropertyCategory;
  label?: string;
  aspect?: string;
  iconClassName?: string;
}) {
  return (
    <div
      className={`relative ${aspect} bg-navy overflow-hidden rounded`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 30% 30%, rgba(200,162,74,0.18) 0, transparent 55%), radial-gradient(circle at 75% 75%, rgba(200,162,74,0.12) 0, transparent 55%)",
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`${iconClassName} text-gold/40`}>
          {categoryIcons[category]}
        </div>
      </div>
      <span className="absolute bottom-3 right-4 text-[10px] uppercase tracking-widest text-cream/40">
        {label ?? "Image coming soon"}
      </span>
    </div>
  );
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const similar = getSimilarProperties(property.slug, 3);
  const inspectionMsg = enquiryMessages.inspection(property.title);
  const listingMsg = enquiryMessages.listing(property.title);

  const facts: Array<{ label: string; value: string }> = [
    { label: "Type", value: property.type },
    { label: "Category", value: categoryLabels[property.category] },
    { label: "Status", value: property.status },
    { label: "Location", value: property.location },
  ];
  if (property.bedrooms !== undefined) {
    facts.push({ label: "Bedrooms", value: String(property.bedrooms) });
  }
  if (property.bathrooms !== undefined) {
    facts.push({ label: "Bathrooms", value: String(property.bathrooms) });
  }
  if (property.size) {
    facts.push({ label: "Size", value: property.size });
  }

  // Gallery placeholders — render 4 tiles whether or not real images exist.
  const galleryTiles = property.gallery.length
    ? property.gallery.slice(0, 4)
    : Array.from({ length: 4 });

  return (
    <>
      {/* HEADER */}
      <section className="relative bg-navy text-cream overflow-hidden">
        <div aria-hidden className="absolute inset-0 navy-pattern" />
        <Container size="wide" className="relative">
          <div className="py-14 sm:py-20 lg:py-24">
            <nav className="text-xs uppercase tracking-widest text-cream/60">
              <Link href="/properties" className="hover:text-gold">
                Properties
              </Link>
              <span className="mx-2 text-gold">/</span>
              <span className="text-cream/85">
                {categoryLabels[property.category]}
              </span>
            </nav>

            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-12 items-end">
              <div className="lg:col-span-8">
                <p className="eyebrow mb-4">{property.type}</p>
                <span className="block w-12 h-px bg-gold mb-6" />
                <h1 className="text-cream">{property.title}</h1>
                <p className="mt-4 text-cream/80 text-lg">
                  {property.location}
                </p>
                <p className="mt-4 text-cream/70 max-w-2xl">
                  {property.shortDescription}
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="text-xs uppercase tracking-widest text-cream/60">
                  Price
                </p>
                <p className="font-serif text-3xl sm:text-4xl text-gold mt-2">
                  {property.price}
                </p>
                <span className="inline-block mt-3 bg-cream/10 text-cream text-[10px] uppercase tracking-widest px-3 py-1.5">
                  {property.status}
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <WhatsAppButton message={inspectionMsg} label="Book Inspection" />
              <PhoneButton label="Call advisor" variant="outline-light" />
              <Button variant="outline-light" href="#enquiry">
                Send enquiry
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* MAIN IMAGE */}
      <section className="bg-cream pt-8 sm:pt-10">
        <Container size="wide">
          {property.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={property.image}
              alt={property.title}
              className="w-full aspect-[16/9] object-cover rounded shadow-card"
            />
          ) : (
            <ImagePlaceholder
              category={property.category}
              label="Main image — coming soon"
              aspect="aspect-[16/9]"
              iconClassName="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40"
            />
          )}
        </Container>
      </section>

      {/* OVERVIEW + AT-A-GLANCE */}
      <Section tone="cream" className="!pt-6 sm:!pt-8 lg:!pt-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">Overview</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2 className="text-3xl sm:text-4xl">{property.title}</h2>
            <p className="mt-5 text-base sm:text-lg text-charcoal leading-relaxed">
              {property.description}
            </p>

            <div className="mt-10">
              <p className="eyebrow mb-4">Features</p>
              <span className="block w-12 h-px bg-gold mb-6" />
              <ul className="grid gap-3 sm:grid-cols-2">
                {property.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-sm sm:text-base text-charcoal"
                  >
                    <span className="mt-1.5 block w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-white border border-soft-gray rounded shadow-card p-6 sm:p-8">
              <p className="eyebrow mb-3">At a glance</p>
              <span className="block w-12 h-px bg-gold mb-5" />
              <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[10px] uppercase tracking-widest text-charcoal-muted">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-sm text-navy font-medium">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 pt-6 border-t border-soft-gray space-y-3">
                <WhatsAppButton
                  message={inspectionMsg}
                  label="Book Inspection"
                  fullWidth
                />
                <PhoneButton
                  label="Call us"
                  showNumber
                  variant="outline-dark"
                  fullWidth
                />
                <a
                  href={emailHref}
                  className="block text-center text-sm text-navy hover:text-gold transition-colors underline underline-offset-4"
                >
                  {contactConfig.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* GALLERY */}
      <Section tone="white">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Gallery</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2 className="text-3xl sm:text-4xl">A closer look.</h2>
            <p className="mt-4 text-charcoal-muted">
              Photography is added during the inspection-ready review.
              Request the full pack — we&apos;ll send floor plans, surveys, and
              high-resolution images directly.
            </p>
          </div>
          <WhatsAppButton
            message={listingMsg}
            label="Request the media pack"
            variant="outline-dark"
          />
        </div>

        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryTiles.map((src, i) =>
            typeof src === "string" && src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={src}
                alt={`${property.title} — image ${i + 1}`}
                className="w-full aspect-[4/3] object-cover rounded"
              />
            ) : (
              <ImagePlaceholder
                key={i}
                category={property.category}
                label={`Image ${i + 1}`}
                aspect="aspect-[4/3]"
              />
            )
          )}
        </div>
      </Section>

      {/* ENQUIRY FORM */}
      <Section tone="cream" id="enquiry">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Enquire about this property</p>
            <span className="block w-12 h-px bg-gold mb-6" />
            <h2>Get the full picture.</h2>
            <p className="mt-5 text-charcoal-muted leading-relaxed">
              Send a short brief — preferred inspection date, financing
              approach, anything specific. A property advisor responds
              personally, within one business day.
            </p>

            <div className="mt-8 space-y-3">
              <WhatsAppButton
                message={listingMsg}
                label="Ask on WhatsApp instead"
              />
              <PhoneButton showNumber variant="ghost" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <PropertyEnquiryForm
              propertyId={property.id}
              propertyTitle={property.title}
              defaultInquiryType="Book an inspection"
            />
          </div>
        </div>
      </Section>

      {/* SIMILAR PROPERTIES */}
      {similar.length > 0 && (
        <Section tone="white">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Similar properties</p>
              <span className="block w-12 h-px bg-gold mb-6" />
              <h2 className="text-3xl sm:text-4xl">
                More in {categoryLabels[property.category].toLowerCase()}.
              </h2>
              <p className="mt-4 text-charcoal-muted">
                A short list of comparable opportunities currently on our
                books — useful if this one doesn&apos;t quite fit.
              </p>
            </div>
            <Button variant="ghost" href="/properties">
              See all properties →
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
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

      {/* BACK TO LISTINGS */}
      <section className="bg-cream">
        <Container>
          <div className="py-10 border-t border-navy/10 text-center">
            <Link
              href="/properties"
              className="text-sm text-navy hover:text-gold transition-colors"
            >
              ← Back to all properties
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
