import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { PageIntro } from "@/components/lga-sections";
import { QuoteForm } from "@/components/quote-form";
import { SiteLayout } from "@/components/lga-site-shell";
import { contactDetails } from "@/data/lga-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Request a quote | Contact LGA Aluminium" },
      { name: "description", content: "Request a quote from LGA Aluminium for custom aluminium windows, doors and glass work in Midrand." },
      { property: "og:title", content: "Request a quote | Contact LGA Aluminium" },
      { property: "og:description", content: "Share your project details with LGA Aluminium and continue your quote request in WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="Start a project"
        title="Tell us what you need."
        description="Share a few details and your completed quote request will open in WhatsApp, ready to send to LGA Aluminium."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-20">
        <div>
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Quote request</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">A little about your project</h2>
          </div>
          <QuoteForm />
        </div>

        <aside className="border-t-2 border-brand-blue pt-6 lg:pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Contact details</p>
          <h2 className="mt-3 font-display text-3xl">LGA Aluminium</h2>

          <div className="mt-8 space-y-7">
            <div className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold">Call us</h3>
                <div className="mt-2 grid gap-2">
                  {contactDetails.phones.map((phone) => (
                    <a key={phone} href={`tel:+${phone.replaceAll(" ", "")}`} className="text-sm text-muted-foreground transition-colors hover:text-brand-blue">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold">Email</h3>
                <a href={`mailto:${contactDetails.email}`} className="mt-2 block break-all text-sm text-muted-foreground transition-colors hover:text-brand-blue">
                  {contactDetails.email}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold">Find us</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{contactDetails.address}</p>
                <p className="mt-1 text-sm text-muted-foreground">{contactDetails.area}</p>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}