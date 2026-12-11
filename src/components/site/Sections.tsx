import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Handshake, Users, Workflow, MessageSquare, BadgeCheck } from "lucide-react";
import { SERVICES } from "./data";

export function SectionHeading({ eyebrow, title, intro, center }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold text-brand-deep sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function ServicesGrid() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s) => (
        <article key={s.slug} className="group relative overflow-hidden rounded-lg border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-brand-bright hover:shadow-xl">
          <div className="absolute right-0 top-0 h-16 w-16 bg-brand-bright/10 slash-accent transition-colors group-hover:bg-brand-bright/25" aria-hidden />
          <div className="flex size-12 items-center justify-center rounded-md bg-brand text-primary-foreground"><s.icon className="size-6" aria-hidden /></div>
          <h3 className="mt-5 text-lg font-bold text-brand-deep">{s.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
          <Link to="/services" hash={s.slug} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:gap-2 transition-all">
            Learn more <ArrowRight className="size-4" aria-hidden /><span className="sr-only">about {s.title}</span>
          </Link>
        </article>
      ))}
    </div>
  );
}

const REASONS = [
  { icon: ShieldCheck, title: "Reliability", text: "We take every commitment seriously and follow through." },
  { icon: BadgeCheck, title: "Professional Service", text: "Courteous, organised handling from first call to delivery." },
  { icon: Users, title: "Customer-Focused", text: "Solutions shaped around your requirements, not a template." },
  { icon: Workflow, title: "Efficient Coordination", text: "Careful planning to keep your goods moving smoothly." },
  { icon: MessageSquare, title: "Transparent Communication", text: "Clear updates so you always know where things stand." },
  { icon: Handshake, title: "Commitment to Trust", text: "Long-term relationships built on honesty and dependability." },
];

export function Reasons() {
  return (
    <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {REASONS.map((r) => (
        <div key={r.title} className="bg-background p-7">
          <r.icon className="size-8 text-brand-bright" aria-hidden />
          <h3 className="mt-4 text-lg font-bold text-brand-deep">{r.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
        </div>
      ))}
    </div>
  );
}

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-brand">
      <div className="absolute right-0 top-0 h-full w-1/2 bg-brand-bright/25 slash-accent" aria-hidden />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 text-primary-foreground sm:px-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Looking for a Reliable Logistics Partner?</h2>
          <p className="mt-3 max-w-xl opacity-90">Connect with RAM Logistics to discuss your transportation and logistics requirements.</p>
        </div>
        <Link to="/contact" className="btn-bright shrink-0">Contact Our Team <ArrowRight className="size-4" aria-hidden /></Link>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-deep text-primary-foreground">
      <div className="absolute right-0 top-0 h-full w-2/5 bg-brand/60 slash-accent" aria-hidden />
      <div className="absolute right-0 top-0 h-2/3 w-1/4 bg-brand-bright/30 slash-accent" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg opacity-90">{intro}</p>
      </div>
    </section>
  );
}
