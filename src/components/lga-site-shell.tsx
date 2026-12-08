import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contactDetails } from "@/data/lga-content";
import { lgaMedia } from "@/lib/lga-media";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
] as const;

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-white/10 bg-brand-ink text-brand-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="LGA Aluminium home">
          <img src={lgaMedia.logo} alt="LGA Aluminium logo" className="size-11 shrink-0 object-cover" />
          <span className="min-w-0">
            <span className="block font-display text-xl leading-none">LGA Aluminium</span>
            <span className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-brand-white/65">
              Glass & aluminium
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-white/70 transition-colors hover:text-brand-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild size="sm" className="hidden bg-brand-blue text-brand-white hover:bg-brand-blue-deep sm:inline-flex">
            <Link to="/contact">Request a quote <ArrowUpRight aria-hidden="true" /></Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-brand-white hover:bg-brand-white/10 hover:text-brand-white lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-brand-white/10 bg-brand-ink px-5 pb-5 pt-2 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="border-b border-brand-white/10 py-3 text-sm font-semibold text-brand-white/80 transition-colors hover:text-brand-white"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-4 bg-brand-blue text-brand-white hover:bg-brand-blue-deep sm:hidden">
              <Link to="/contact" onClick={() => setMenuOpen(false)}>Request a quote <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-brand-ink text-brand-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.1fr_0.9fr_1fr] md:py-16">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <img src={lgaMedia.logo} alt="" className="size-10 object-cover" />
            <span className="font-display text-2xl">LGA Aluminium</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-brand-white/65">{contactDetails.area} · We bring light and quality to you.</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-white/50">Explore</p>
          <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {navigation.slice(1).map((item) => (
              <Link key={item.to} to={item.to} className="text-sm text-brand-white/75 transition-colors hover:text-brand-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-white/50">Talk to us</p>
          <a href={`tel:+${contactDetails.phones[0]?.replaceAll(" ", "")}`} className="mt-4 block text-lg font-semibold text-brand-white hover:text-brand-blue">
            {contactDetails.phones[0]}
          </a>
          <a href={`mailto:${contactDetails.email}`} className="mt-2 block break-all text-sm text-brand-white/70 hover:text-brand-white">
            {contactDetails.email}
          </a>
        </div>
      </div>
      <div className="border-t border-brand-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 text-xs text-brand-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} LGA Aluminium</span>
          <span>Midrand, Gauteng, South Africa</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}