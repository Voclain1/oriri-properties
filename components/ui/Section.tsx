import { cn } from "@/lib/cn";
import Container from "./Container";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  containerSize?: "default" | "narrow" | "wide";
  tone?: "cream" | "white" | "navy" | "gray";
  spacing?: "default" | "compact" | "loose";
  as?: "section" | "div" | "article";
  id?: string;
};

const tones = {
  cream: "bg-cream text-charcoal",
  white: "bg-white text-charcoal",
  navy: "bg-navy text-cream",
  gray: "bg-soft-gray text-charcoal",
};

const spacings = {
  compact: "py-10 sm:py-14",
  default: "py-12 sm:py-16 lg:py-24",
  loose: "py-16 sm:py-24 lg:py-36",
};

export default function Section({
  children,
  className,
  containerClassName,
  containerSize = "default",
  tone = "cream",
  spacing = "default",
  as: Tag = "section",
  id,
}: SectionProps) {
  return (
    <Tag id={id} className={cn(tones[tone], spacings[spacing], className)}>
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </Tag>
  );
}
