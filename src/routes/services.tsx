import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight } from "lucide-react";
import hero from "@/assets/hero-truck.jpg";
import warehouse from "@/assets/warehouse.jpg";
import { PageHero, CTASection } from "@/components/site/Sections";
import { SERVICES } from "@/components/site/data";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [ { title: "Logistics Services | RAM Logistics Thane" }, { name: "description", content: "Transportation, road freight, cargo management, supply chain, warehousing and business logistics from RAM Logistics." }, { property: "og:title", content: "Logistics Services | RAM Logistics Thane" }, { property: "og:description", content: "Transportation, road freight, cargo management, supply chain, warehousing and business logistics from RAM Logistics." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Our Services" title="Logistics Services Built Around You" intro="Explore how RAM Logistics can support your transportation and logistics needs." />
      <div className="py-12">
        {SERVICES.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-28 py-12">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
              <img src={i % 2 ? warehouse : hero} alt="" loading="lazy" width={1200} height={800} className={"aspect-[3/2] w-full rounded-lg object-cover shadow-lg " + (i % 2 ? "lg:order-2" : "")} />
              <div>
                <div className="flex size-12 items-center justify-center rounded-md bg-brand text-primary-foreground"><s.icon className="size-6" aria-hidden /></div>
                <h2 className="mt-5 text-3xl font-extrabold text-brand-deep">{s.title}</h2>
                <p className="mt-4 text-muted-foreground">{s.long}</p>
                <ul className="mt-6 space-y-2">
                  {s.benefits.map((b) => <li key={b} className="flex items-center gap-3 font-medium"><CheckCircle2 className="size-5 text-brand-bright" aria-hidden />{b}</li>)}
                </ul>
                <Link to="/contact" search={{ service: s.title }} className="btn-primary mt-8">Request a Quote <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </div>
          </section>
        ))}
      </div>
      <CTASection />
    </>
  );
}
