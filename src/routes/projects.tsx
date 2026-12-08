import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, ProjectGrid, QuoteLink } from "@/components/lga-sections";
import { SiteLayout } from "@/components/lga-site-shell";
import { productRangeImage, projects } from "@/data/lga-content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects done | LGA Aluminium" },
      { name: "description", content: "See LGA Aluminium's completed aluminium door, garage door and glass projects in Midrand and Gauteng." },
      { property: "og:title", content: "Projects done | LGA Aluminium" },
      { property: "og:description", content: "A selection of LGA Aluminium installations and the products and services available for your project." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="Projects done"
        title="Openings made for everyday life."
        description="A selection of aluminium doors, garage doors and glass work from LGA Aluminium."
      />

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <ProjectGrid projects={projects} />
      </section>

      <section className="border-y border-border bg-brand-frost">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-[0.95fr_1.05fr] md:items-center md:gap-16 md:py-20">
          <div className="overflow-hidden border border-border bg-background">
            <img src={productRangeImage.image} alt={productRangeImage.alt} className="h-auto w-full" loading="lazy" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">The LGA range</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">More ways to shape a space.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              Aluminium windows, sliding and folding systems, garage doors, shopfronts, frameless glass, fittings and replacement glass.
            </p>
            <div className="mt-7">
              <QuoteLink />
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}