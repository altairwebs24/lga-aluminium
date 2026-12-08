import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, QuoteLink } from "@/components/lga-sections";
import { SiteLayout } from "@/components/lga-site-shell";
import { services } from "@/data/lga-content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Aluminium & glass services | LGA Aluminium" },
      { name: "description", content: "Explore LGA Aluminium's custom windows, doors, garage doors, shopfronts, glass and installation services in Midrand." },
      { property: "og:title", content: "Aluminium & glass services | LGA Aluminium" },
      { property: "og:description", content: "Custom aluminium windows, sliding and folding doors, garage doors, shopfronts, glass solutions and fittings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="What we do"
        title="Aluminium and glass, shaped around your space."
        description="Explore custom windows, doors and glass work for residential and commercial projects."
      />

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <article key={service.title} className="border-t border-border py-7 md:py-9">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl text-brand-blue">0{index + 1}</span>
                <ArrowUpRight className="size-4 text-brand-steel" aria-hidden="true" />
              </div>
              <h2 className="mt-7 font-display text-3xl leading-tight">{service.title}</h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-brand-ink text-brand-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-[1fr_auto] md:items-center md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">A made-to-measure start</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight md:text-6xl">Tell us about the opening you have in mind.</h2>
          </div>
          <div className="flex flex-col items-start gap-3">
            <QuoteLink />
            <Button asChild variant="link" className="h-auto px-0 text-brand-white/75 hover:text-brand-white">
              <Link to="/projects">See completed projects <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}