import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { MapPin, Phone, User, FileText, MessageCircle, Send } from "lucide-react";
import { PageHero } from "@/components/site/Sections";
import { COMPANY, SERVICES } from "@/components/site/data";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { service?: string } =>
    typeof s["service"] === "string" ? { service: s["service"] } : {},
  head: () => ({
    meta: [
      { title: "Contact RAM Logistics | Get a Quote" },
      { name: "description", content: "Contact RAM Logistics, Thane West. Call +91 92667 44525 or send an enquiry for a logistics quote." },
      { property: "og:title", content: "Contact RAM Logistics | Get a Quote" },
      { property: "og:description", content: "Send an enquiry or call RAM Logistics for your transportation and logistics needs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().max(100).optional(),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().regex(/^[+\d\s-]{7,20}$/, "Please enter a valid phone number"),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().trim().min(10, "Please add a few details (10+ characters)").max(1000),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const field = "mt-1 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:border-brand-bright";

function Contact() {
  const { service } = Route.useSearch();
  const [selectedService, setSelectedService] = useState("");
  useEffect(() => {
    setSelectedService(
      service === "Other" || SERVICES.some((option) => option.title === service) ? service ?? "" : "",
    );
  }, [service]);

  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Errors = {};
      r.error.issues.forEach((i) => { errs[i.path[0] as keyof Errors] ??= i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    const v = r.data;
    const text = `New enquiry for RAM Logistics\nName: ${v.name}\nCompany: ${v.company || "-"}\nEmail: ${v.email}\nPhone: ${v.phone}\nService: ${v.service}\nMessage: ${v.message}`;
    window.open(`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  const Err = ({ k }: { k: keyof Errors }) => errors[k] ? <p id={`${k}-err`} role="alert" className="mt-1 text-xs font-medium text-destructive">{errors[k]}</p> : null;
  const aria = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's Talk About Your Logistics Needs" intro="Send us your requirements and our team will get back to you." />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5">
          <aside className="space-y-4 lg:col-span-2">
            {[
              { icon: User, l: "Contact Person", v: COMPANY.contact },
              { icon: Phone, l: "Phone", v: <a href={COMPANY.phoneHref} className="hover:underline">{COMPANY.phone}</a> },
              { icon: MapPin, l: "Address", v: COMPANY.address.join(" ") },
              { icon: FileText, l: "GSTIN", v: COMPANY.gstin },
            ].map((c) => (
              <div key={c.l} className="flex gap-4 rounded-lg border border-border p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-brand text-primary-foreground"><c.icon className="size-5" aria-hidden /></div>
                <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.l}</p><p className="mt-1 font-medium text-brand-deep">{c.v}</p></div>
              </div>
            ))}
            <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-bright w-full"><MessageCircle className="size-5" aria-hidden /> Chat on WhatsApp</a>
            <iframe title="Map showing RAM Logistics location in Thane West" className="h-64 w-full rounded-lg border border-border" loading="lazy"
              src="https://www.google.com/maps?q=Vrindavan+Society+Bus+Stop,+Thane+West&output=embed" />
          </aside>

          <div className="rounded-lg border border-border bg-surface p-6 sm:p-10 lg:col-span-3">
            <h2 className="text-2xl font-extrabold text-brand-deep">Request a Quote</h2>
            <p className="mt-2 text-sm text-muted-foreground">Submitting opens WhatsApp with your enquiry ready to send to our team.</p>
            {sent && <p role="status" className="mt-4 rounded-md border border-brand-bright bg-background p-3 text-sm font-medium text-brand">WhatsApp has opened with your enquiry — please press send there to reach us.</p>}
            <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="name" className="text-sm font-semibold">Name *</label><input id="name" name="name" autoComplete="name" className={field} {...aria("name")} /><Err k="name" /></div>
              <div><label htmlFor="company" className="text-sm font-semibold">Company Name</label><input id="company" name="company" autoComplete="organization" className={field} /></div>
              <div><label htmlFor="email" className="text-sm font-semibold">Email Address *</label><input id="email" name="email" type="email" autoComplete="email" className={field} {...aria("email")} /><Err k="email" /></div>
              <div><label htmlFor="phone" className="text-sm font-semibold">Phone Number *</label><input id="phone" name="phone" type="tel" autoComplete="tel" className={field} {...aria("phone")} /><Err k="phone" /></div>
              <div className="sm:col-span-2"><label htmlFor="service" className="text-sm font-semibold">Service Required *</label>
                <select id="service" name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} className={field} {...aria("service")}>
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
                  <option>Other</option>
                </select><Err k="service" /></div>
              <div className="sm:col-span-2"><label htmlFor="message" className="text-sm font-semibold">Message *</label><textarea id="message" name="message" rows={5} className={field} {...aria("message")} /><Err k="message" /></div>
              <button type="submit" className="btn-primary sm:col-span-2"><Send className="size-4" aria-hidden /> Send Enquiry</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
