import WhatsAppIcon from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/cn";

type Variant = "green" | "outline-light" | "outline-dark" | "ghost";
type Size = "sm" | "md" | "lg";

type Props = {
  message: string;
  label?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-wide rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2";

const variants: Record<Variant, string> = {
  green: "bg-[#25D366] text-white hover:bg-[#1ebe5a]",
  "outline-light":
    "border border-cream/40 text-cream hover:bg-cream hover:text-navy focus-visible:ring-offset-navy",
  "outline-dark":
    "border border-navy text-navy hover:bg-navy hover:text-cream",
  ghost: "text-navy hover:text-gold",
};

const sizes: Record<Size, string> = {
  sm: "text-xs px-4 py-2",
  md: "text-sm px-6 py-3",
  lg: "text-base px-8 py-4",
};

const iconSizes: Record<Size, string> = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

export default function WhatsAppButton({
  message,
  label = "Chat on WhatsApp",
  variant = "green",
  size = "md",
  className,
  fullWidth,
}: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        base,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
    >
      <WhatsAppIcon className={iconSizes[size]} />
      {label}
    </a>
  );
}
