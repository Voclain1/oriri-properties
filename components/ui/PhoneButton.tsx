import { contactConfig, phoneHref } from "@/lib/contact";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline-dark" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

type Props = {
  label?: string;
  showNumber?: boolean;
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-wide rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2";

const variants: Record<Variant, string> = {
  primary: "bg-gold text-navy hover:bg-gold-hover",
  "outline-dark":
    "border border-navy text-navy hover:bg-navy hover:text-cream",
  "outline-light":
    "border border-cream/40 text-cream hover:bg-cream hover:text-navy focus-visible:ring-offset-navy",
  ghost: "text-navy hover:text-gold",
};

const sizes: Record<Size, string> = {
  sm: "text-xs px-4 py-2",
  md: "text-sm px-6 py-3",
  lg: "text-base px-8 py-4",
};

const iconSizes: Record<Size, string> = {
  sm: "w-4 h-4",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function PhoneButton({
  label = "Call us",
  showNumber = false,
  variant = "outline-dark",
  size = "md",
  className,
  fullWidth,
}: Props) {
  return (
    <a
      href={phoneHref}
      className={cn(
        base,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
    >
      <PhoneIcon className={iconSizes[size]} />
      <span>{label}</span>
      {showNumber && (
        <span className="ml-1 hidden sm:inline opacity-80">
          · {contactConfig.phone}
        </span>
      )}
    </a>
  );
}
