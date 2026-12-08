import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import type { projects } from "@/data/lga-content";
import { lgaMedia } from "@/lib/lga-media";

type Project = (typeof projects)[number];

export function QuoteLink() {
  return (
    <Button asChild size="lg" className="h-12 bg-brand-blue px-5 text-brand-white hover:bg-brand-blue-deep">
      <Link to="/contact">Request a quote <ArrowRight aria-hidden="true" /></Link>
    </Button>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:pb-16 md:pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">{eyebrow}</p>
        <h1 className="mt-4 max-w-5xl font-display text-5xl leading-[0.98] md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
      </div>
    </section>
  );
}

export function ProjectGrid({ projects: items }: { projects: readonly Project[] }) {
  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((project, index) => (
        <article key={project.title} className="group min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden bg-brand-frost">
            <img
              src={project.image}
              alt={project.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              loading={index < 3 ? "eager" : "lazy"}
            />
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-border py-4">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-brand-blue">{project.category}</p>
              <h3 className="mt-2 font-display text-2xl leading-tight">{project.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{project.description}</p>
            </div>
            <span className="font-display text-xl text-brand-steel">0{index + 1}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export function VideoStatement({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-brand-ink text-brand-white md:min-h-[40rem]">
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={lgaMedia.secondVideo}
        poster={lgaMedia.projects.glassGarage}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="brand-video-shade absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 pt-28 md:pb-20">
        <div className="max-w-3xl border-l-2 border-brand-blue pl-5 md:pl-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-white/75">{eyebrow}</p>
          <h2 className="mt-4 font-display text-5xl leading-[0.98] md:text-7xl">{title}</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-brand-white/80">{description}</p>
        </div>
      </div>
    </section>
  );
}