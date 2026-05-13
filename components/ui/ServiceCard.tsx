import Link from "next/link";
import { cn } from "@/lib/cn";

type ServiceCardProps = {
  title: string;
  summary: string;
  href?: string;
  number?: string;
  className?: string;
};

export default function ServiceCard({
  title,
  summary,
  href,
  number,
  className,
}: ServiceCardProps) {
  const inner = (
    <div
      className={cn(
        "group h-full bg-white border border-soft-gray rounded shadow-card",
        "p-6 sm:p-8 transition-all duration-300",
        href && "hover:shadow-card-hover hover:border-gold/40",
        className
      )}
    >
      {number && (
        <span className="block font-serif text-gold text-sm mb-4">
          {number}
        </span>
      )}
      <span className="block w-8 h-px bg-gold mb-5" />
      <h3 className="text-xl sm:text-2xl">{title}</h3>
      <p className="mt-3 text-sm sm:text-base text-charcoal-muted leading-relaxed">
        {summary}
      </p>
      {href && (
        <span className="mt-6 inline-flex items-center text-sm font-medium text-navy group-hover:text-gold">
          Learn more
          <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {inner}
      </Link>
    );
  }

  return inner;
}
