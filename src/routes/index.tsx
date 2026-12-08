import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProjectGrid, QuoteLink, VideoStatement } from "@/components/lga-sections";
import { SiteLayout } from "@/components/lga-site-shell";
import { projects, services } from "@/data/lga-content";
import { lgaMedia } from "@/lib/lga-media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LGA Aluminium | Custom aluminium & glass in Midrand" },
      {
        name: "description",
        content: "Made-to-measure aluminium windows, doors and glass solutions, professionally installed in Midrand and Gauteng.",
      },
      { property: "og:title", content: "LGA Aluminium | Custom aluminium & glass in Midrand" },
      {
        property: "og:description",
        content: "Made-to-measure aluminium windows, doors and glass solutions, professionally installed in Midrand and Gauteng.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <section className="relative isolate flex min-h-[calc(88svh-5rem)] items-end overflow-hidden bg-brand-ink text-brand-white">
        <video
          className="absolute inset-0 h-full w-full object-cover object-center"
          src={lgaMedia.heroVideo}
          poster={lgaMedia.projects.slidingDoors}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="brand-video-shade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-24 md:pb-20">
          <div className="max-w-4xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white/80">
              LGA Aluminium <span className="px-2 text-brand-blue">/</span> Midrand, Gauteng
            </p>
            <h1 className="font-display text-5xl leading-[0.96] md:text-7xl xl:text-8xl">
              Bring the outside <span className="text-brand-blue">closer.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-brand-white/85 md:text-lg">
              Custom aluminium windows, doors and glass solutions, made for the way you live.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <QuoteLink />
              <Button
                asChild
                variant="outline"
                className="h-12 border-brand-white/60 bg-brand-ink/25 px-5 text-brand-white hover:bg-brand-white/10 hover:text-brand-white"
              >
                <Link to="/projects">Explore projects <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-brand-white/30 pt-4 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-brand-white/75 md:mt-16">
            <span>We bring light and quality to you.</span>
            <span className="hidden items-center gap-2 sm:flex">
              Scroll to explore <ArrowDownRight className="size-4 text-brand-blue" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:items-end md:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Made to measure</p>
          <div>
            <h2 className="max-w-3xl font-display text-4xl leading-tight md:text-6xl">
              Details that make a room feel different.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              From a single replacement window to a complete set of doors, LGA Aluminium brings together careful fabrication, quality products and professional installation.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mb-8 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Selected work</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-6xl">Projects done.</h2>
          </div>
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand-blue">
            View all projects <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ProjectGrid projects={projects.slice(0, 3)} />
      </section>

      <VideoStatement
        eyebrow="Windows & glass"
        title="Let the light find its way in."
        description="Thoughtfully selected aluminium systems create clean openings, clear views and a natural connection to the outdoors."
      />

      <section className="border-b border-border bg-brand-frost">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Our services</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-6xl">Made for your opening.</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
              Aluminium, glass and finishing details for homes and commercial spaces.
            </p>
            <Button asChild variant="link" className="mt-4 h-auto px-0 text-brand-blue">
              <Link to="/services">Discover our services <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="grid content-start gap-0 border-t border-border sm:grid-cols-2 sm:gap-x-8">
            {services.slice(0, 4).map((service, index) => (
              <Link
                key={service.title}
                to="/services"
                className="group flex items-center justify-between gap-4 border-b border-border py-5 text-base font-semibold transition-colors hover:text-brand-blue"
              >
                <span className="flex items-center gap-4">
                  <span className="font-display text-xl text-brand-blue">0{index + 1}</span>
                  {service.title}
                </span>
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-blue text-brand-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-white/80">Start with a conversation</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-6xl">Tell us what you have in mind.</h2>
          </div>
          <Button asChild variant="secondary" size="lg" className="h-12 shrink-0 bg-brand-white px-6 text-brand-ink hover:bg-brand-frost">
            <Link to="/contact">Request a quote <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
