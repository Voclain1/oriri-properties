import Link from "next/link";
import { cn } from "@/lib/cn";
import type { PropertyCategory, PropertyStatus } from "@/lib/properties";

type PropertyCardProps = {
  title: string;
  location: string;
  price: string;
  type?: string;
  status?: PropertyStatus;
  category?: PropertyCategory;
  image?: string;
  href?: string;
  bedrooms?: number;
  bathrooms?: number;
  size?: string;
  className?: string;
};

const categoryIcons: Record<PropertyCategory, React.ReactNode> = {
  land: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18h18" />
      <path d="M5 18l3-8 4 5 3-3 4 6" />
      <path d="M3 21h18" />
    </svg>
  ),
  residential: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
  commercial: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16" />
      <path d="M15 9h4a1 1 0 0 1 1 1v11" />
      <path d="M4 21h16" />
      <path d="M8 8h3M8 12h3M8 16h3" />
    </svg>
  ),
  investment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M14 7h7v7" />
    </svg>
  ),
};

export default function PropertyCard({
  title,
  location,
  price,
  type,
  status,
  category,
  image,
  href = "#",
  bedrooms,
  bathrooms,
  size,
  className,
}: PropertyCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col h-full bg-white rounded shadow-card overflow-hidden",
        "border border-soft-gray transition-all duration-300",
        "hover:shadow-card-hover hover:-translate-y-1",
        className
      )}
    >
      <div className="relative aspect-[4/3] bg-navy overflow-hidden">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 30%, rgba(200,162,74,0.18) 0, transparent 55%), radial-gradient(circle at 75% 75%, rgba(200,162,74,0.12) 0, transparent 55%)",
            }}
          >
            {category && (
              <div className="w-20 h-20 text-gold/40 transition-transform duration-500 group-hover:scale-110">
                {categoryIcons[category]}
              </div>
            )}
            <span className="absolute bottom-3 right-4 text-[10px] uppercase tracking-widest text-cream/40">
              Image coming soon
            </span>
          </div>
        )}
        {status && (
          <span className="absolute top-4 left-4 bg-navy text-cream text-[10px] uppercase tracking-widest px-3 py-1.5 z-10">
            {status}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {type && (
          <p className="text-[11px] uppercase tracking-widest text-gold mb-2">
            {type}
          </p>
        )}
        <h4 className="text-lg sm:text-xl">{title}</h4>
        <p className="mt-1 text-sm text-charcoal-muted">{location}</p>

        {(bedrooms !== undefined || bathrooms !== undefined || size) && (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-charcoal-muted">
            {bedrooms !== undefined && <span>{bedrooms} Beds</span>}
            {bathrooms !== undefined && <span>{bathrooms} Baths</span>}
            {size && <span>{size}</span>}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="pt-5 border-t border-soft-gray flex items-baseline justify-between">
            <span className="font-serif text-lg text-navy">{price}</span>
            <span className="text-xs text-navy group-hover:text-gold transition-colors">
              View details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
