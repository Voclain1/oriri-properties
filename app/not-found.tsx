import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const suggestions = [
  { href: "/properties", label: "Browse properties" },
  { href: "/services", label: "View our services" },
  { href: "/about", label: "About Oriri" },
  { href: "/contact", label: "Contact us" },
];

export default function NotFound() {
  return (
    <section className="relative bg-navy text-cream overflow-hidden">
      <div aria-hidden className="absolute inset-0 navy-pattern" />
      <Container size="narrow">
        <div className="relative py-24 sm:py-32 lg:py-40 text-center">
          <p className="eyebrow mb-4">Error 404</p>
          <span className="block w-12 h-px bg-gold mx-auto mb-6" />
          <p className="font-serif text-7xl sm:text-8xl text-gold/30">404</p>
          <h1 className="text-cream mt-4">Page not found.</h1>
          <p className="mt-4 text-cream/75 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Try
            one of the destinations below — or head back home.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button href="/">Back to home</Button>
            <Button variant="outline-light" href="/contact">
              Contact our team
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t border-cream/10">
            <p className="text-xs uppercase tracking-widest text-cream/60 mb-4">
              Popular destinations
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
              {suggestions.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-cream/85 hover:text-gold underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
