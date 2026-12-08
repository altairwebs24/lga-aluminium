import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro, QuoteLink } from "@/components/lga-sections";
import { SiteLayout } from "@/components/lga-site-shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About LGA Aluminium | Midrand" },
      { name: "description", content: "Meet LGA Aluminium, a Midrand manufacturer and installer of aluminium doors, windows and glass solutions." },
      { property: "og:title", content: "About LGA Aluminium | Midrand" },
      { property: "og:description", content: "A local aluminium and glass team focused on thoughtful products, professional installation and quality service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="About LGA Aluminium"
        title="A better connection between inside and out."
        description="LGA Aluminium manufactures and installs aluminium doors, windows and glass solutions for homes and businesses."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[0.75fr_1.25fr] md:gap-20 md:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Our approach</p>
          <p className="mt-4 font-display text-3xl leading-tight md:text-4xl">We bring light and quality to you.</p>
        </div>
        <div className="max-w-3xl">
          <p className="text-lg leading-8 text-foreground">
            Every opening changes how a space feels. LGA Aluminium works with aluminium and glass to bring in natural light, improve security and give a home or business a considered modern finish.
          </p>
          <p className="mt-6 text-base leading-7 text-muted-foreground">
            From custom-sized work and fittings to installation and glass replacement, the team supports projects from the first conversation through to the finished detail.
          </p>
          <Button asChild variant="link" className="mt-5 h-auto px-0 text-brand-blue">
            <a href="mailto:turrelmotshana@gmail.com">Ask us about your project <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </section>

      <section className="border-y border-border bg-brand-frost">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">What matters to us</p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl">The finish is in the details.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Quality products", copy: "Aluminium and glass solutions chosen for the opening and the space." },
              { title: "Professional installation", copy: "A considered fit, with the right attention to the details around it." },
              { title: "On-time delivery", copy: "Clear communication as your project moves from planning to completion." },
            ].map((item) => (
              <article key={item.title} className="border-t-2 border-brand-blue pt-5">
                <Check className="size-5 text-brand-blue" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Based in Midrand</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Let’s plan your next opening.</h2>
        </div>
        <QuoteLink />
      </section>
    </SiteLayout>
  );
}