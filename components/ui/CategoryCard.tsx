import Link from "next/link";
import { cn } from "@/lib/cn";

type CategoryCardProps = {
  title: string;
  description: string;
  href?: string;
  icon: "land" | "home" | "commercial" | "investment";
  className?: string;
};

const icons: Record<CategoryCardProps["icon"], React.ReactNode> = {
  land: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18h18" />
      <path d="M5 18l3-8 4 5 3-3 4 6" />
      <path d="M3 21h18" />
    </svg>
  ),
  home: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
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
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16" />
      <path d="M15 9h4a1 1 0 0 1 1 1v11" />
      <path d="M4 21h16" />
      <path d="M8 8h3M8 12h3M8 16h3" />
      <path d="M17 13h0M17 17h0" />
    </svg>
  ),
  investment: (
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
};

export default function CategoryCard({
  title,
  description,
  href = "/properties",
  icon,
  className,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group block h-full bg-white border border-soft-gray rounded shadow-card",
        "p-6 sm:p-8 transition-all duration-300",
        "hover:shadow-card-hover hover:border-gold/40 hover:-translate-y-0.5",
        className
      )}
    >
      <div className="w-12 h-12 sm:w-14 sm:h-14 text-gold mb-6">
        {icons[icon]}
      </div>
      <h4 className="text-lg sm:text-xl">{title}</h4>
      <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
        {description}
      </p>
      <span className="mt-6 inline-flex items-center text-xs uppercase tracking-widest text-navy group-hover:text-gold">
        Browse
        <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
