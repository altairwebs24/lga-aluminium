import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/data/lga-content";
import { buildQuoteWhatsAppUrl, type QuoteRequestDetails } from "@/lib/quote-request";

const emptyRequest: QuoteRequestDetails = {
  name: "",
  phone: "",
  email: "",
  service: "",
  location: "",
  projectDetails: "",
};

export function QuoteForm() {
  const [request, setRequest] = useState<QuoteRequestDetails>(emptyRequest);
  const [serviceError, setServiceError] = useState("");

  function updateField(field: keyof QuoteRequestDetails, value: string) {
    setRequest((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!request.service) {
      setServiceError("Choose a service to continue.");
      return;
    }
    window.location.assign(buildQuoteWhatsAppUrl(request));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="quote-name">Your name</Label>
          <Input
            id="quote-name"
            name="name"
            autoComplete="name"
            required
            value={request.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Name and surname"
            className="h-11 bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="quote-phone">Phone number</Label>
          <Input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={request.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="Your best contact number"
            className="h-11 bg-background"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="quote-email">Email <span className="font-normal text-muted-foreground">(optional)</span></Label>
          <Input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            value={request.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@example.com"
            className="h-11 bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="quote-service">What do you need?</Label>
          <Select
            name="service"
            required
            value={request.service}
            onValueChange={(value) => {
              updateField("service", value);
              setServiceError("");
            }}
          >
            <SelectTrigger id="quote-service" className="h-11 bg-background">
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.title} value={service.title}>{service.title}</SelectItem>
              ))}
              <SelectItem value="Glass replacement">Glass replacement</SelectItem>
              <SelectItem value="Other aluminium or glass work">Other aluminium or glass work</SelectItem>
            </SelectContent>
          </Select>
          {serviceError && <p className="text-sm text-destructive" role="alert">{serviceError}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="quote-location">Project location</Label>
        <Input
          id="quote-location"
          name="location"
          autoComplete="address-level2"
          required
          value={request.location}
          onChange={(event) => updateField("location", event.target.value)}
          placeholder="Suburb or town"
          className="h-11 bg-background"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="quote-details">Tell us about the project</Label>
        <Textarea
          id="quote-details"
          name="projectDetails"
          required
          minLength={10}
          rows={4}
          value={request.projectDetails}
          onChange={(event) => updateField("projectDetails", event.target.value)}
          placeholder="A few details about the opening, dimensions or work you need"
          className="min-h-32 resize-y bg-background"
        />
      </div>

      <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-muted-foreground">
          Your completed request will open in WhatsApp, ready to send to LGA Aluminium.
        </p>
        <Button type="submit" size="lg" className="h-12 shrink-0 bg-brand-blue px-6 text-brand-white hover:bg-brand-blue-deep">
          Continue to WhatsApp <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}