import Container from "./Container";
import Button from "./Button";

type CTASectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export default function CTASection({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: CTASectionProps) {
  return (
    <section className="bg-navy text-cream">
      <Container>
        <div className="py-12 sm:py-16 lg:py-24 text-center">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <span className="block w-12 h-px bg-gold mx-auto mb-6" />
          <h2 className="text-cream max-w-3xl mx-auto">{title}</h2>
          {description && (
            <p className="mt-6 max-w-2xl mx-auto text-cream/75 text-base sm:text-lg">
              {description}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              {primaryCta && (
                <Button href={primaryCta.href}>{primaryCta.label}</Button>
              )}
              {secondaryCta && (
                <Button variant="outline-light" href={secondaryCta.href}>
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
