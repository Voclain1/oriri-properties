"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks, siteConfig } from "@/lib/site";
import { phoneHref } from "@/lib/contact";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-navy/5">
      <Container size="wide">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            href="/"
            className="flex flex-col leading-none"
            onClick={() => setOpen(false)}
          >
            <span className="font-serif text-lg sm:text-xl text-navy">
              {siteConfig.shortName}
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-gold mt-0.5">
              Investment Co. Ltd
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-sm transition-colors py-1",
                    active
                      ? "text-navy font-medium"
                      : "text-charcoal hover:text-navy"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Button href="/contact" size="sm">
              Get in touch
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex flex-col items-center justify-center w-10 h-10 gap-1.5 -mr-2"
          >
            <span
              className={cn(
                "block w-6 h-px bg-navy transition-transform duration-300",
                open && "translate-y-[6px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block w-6 h-px bg-navy transition-opacity duration-300",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block w-6 h-px bg-navy transition-transform duration-300",
                open && "-translate-y-[6px] -rotate-45"
              )}
            />
          </button>
        </div>
      </Container>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-cream transition-opacity duration-300 z-40",
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <Container size="wide" className="h-full overflow-y-auto">
          <nav className="flex flex-col py-6">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between py-4 text-base border-b border-navy/10 last:border-0",
                    active ? "text-navy font-medium" : "text-charcoal"
                  )}
                >
                  <span>{link.label}</span>
                  <span
                    className={cn(
                      "text-xs transition-colors",
                      active ? "text-gold" : "text-charcoal-muted"
                    )}
                  >
                    →
                  </span>
                </Link>
              );
            })}
            <div className="pt-6 pb-4">
              <Button href="/contact" size="md" fullWidth>
                Get in touch
              </Button>
            </div>
            <div className="pt-2 text-center">
              <a
                href={phoneHref}
                className="text-sm text-charcoal-muted hover:text-navy"
              >
                {siteConfig.phone}
              </a>
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
