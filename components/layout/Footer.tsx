import Link from "next/link";
import Container from "@/components/ui/Container";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { navLinks, services, siteConfig } from "@/lib/site";
import {
  emailHref,
  enquiryMessages,
  phoneHref,
  whatsappUrl,
} from "@/lib/contact";

export default function Footer() {
  const serviceLinks = services.slice(0, 6);
  const enquiryLink = whatsappUrl(enquiryMessages.general);

  return (
    <footer className="relative bg-navy text-cream overflow-hidden">
      <div aria-hidden className="absolute inset-0 navy-pattern" />
      <Container size="wide" className="relative">
        <div className="py-16 lg:py-20 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <p className="font-serif text-2xl text-cream">
                {siteConfig.shortName}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-gold mt-1">
                Investment Co. Ltd
              </p>
            </Link>
            <span className="block w-12 h-px bg-gold mt-6" />
            <p className="mt-6 text-sm text-cream/75 max-w-md leading-relaxed">
              {siteConfig.description}
            </p>

            <a
              href={enquiryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm text-cream/85 hover:text-gold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-widest text-gold mb-5">
              Explore
            </p>
            <ul className="space-y-3 text-sm text-cream/80">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest text-gold mb-5">
              Services
            </p>
            <ul className="space-y-3 text-sm text-cream/80">
              {serviceLinks.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="hover:text-gold transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest text-gold mb-5">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-cream/80">
              <li>
                <a
                  href={emailHref}
                  className="hover:text-gold transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={phoneHref}
                  className="hover:text-gold transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  <address className="not-italic">
                    {siteConfig.address.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 py-6 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-xs text-cream/60">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.domain}</p>
        </div>
      </Container>
    </footer>
  );
}
