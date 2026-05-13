import Container from "./Container";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  size?: "default" | "large" | "compact";
  children?: React.ReactNode;
  className?: string;
};

const sizes = {
  compact: "py-12 sm:py-16 lg:py-20",
  default: "py-14 sm:py-20 lg:py-24",
  large: "py-20 sm:py-28 lg:py-36",
};

export default function PageHero({
  eyebrow,
  title,
  description,
  align = "left",
  size = "default",
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative bg-navy text-cream overflow-hidden",
        sizes[size],
        className
      )}
    >
      <div aria-hidden className="absolute inset-0 navy-pattern" />
      <Container>
        <div
          className={cn(
            "relative",
            align === "center" && "text-center mx-auto max-w-3xl",
            align === "left" && "max-w-3xl"
          )}
        >
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <span
            className={cn(
              "block w-12 h-px bg-gold mb-6",
              align === "center" && "mx-auto"
            )}
          />
          <h1 className="text-cream lg:leading-[1.05]">{title}</h1>
          {description && (
            <p
              className={cn(
                "mt-6 text-base sm:text-lg text-cream/80 leading-relaxed",
                align === "left" && "max-w-2xl"
              )}
            >
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
