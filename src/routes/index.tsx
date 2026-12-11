import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import hero from "@/assets/hero-truck.jpg";
import warehouse from "@/assets/warehouse.jpg";
import { SectionHeading, ServicesGrid, Reasons, CTASection } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [ { title: "RAM Logistics | Transport & Logistics Services in Thane" }, { name: "description", content: "Your trusted partner in logistics and transportation. RAM Logistics, Thane West — delivering trust, connecting world." }, { property: "og:title", content: "RAM Logistics | Transport & Logistics Services in Thane" }, { property: "og:description", content: "Your trusted partner in logistics and transportation. RAM Logistics, Thane West — delivering trust, connecting world." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ], scripts: [{ type: "application/ld+json", children: JSON.stringify({"@context":"https://schema.org","@type":"LocalBusiness","name":"RAM Logistics","telephone":"+91 92667 44525","address":{"@type":"PostalAddress","streetAddress":"Shop No. 24A/2, Vrindavan Society, Near Vrindavan Bus Stop","addressLocality":"Thane West","addressRegion":"Maharashtra","addressCountry":"IN"}}) }] }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={hero} alt="Cargo truck on a highway at sunset" width={1600} height={1008} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 hero-overlay" />
        <div className="absolute right-0 top-0 -z-10 h-40 w-1/3 bg-brand-bright/40 slash-accent" aria-hidden />
        <div className="mx-auto max-w-7xl px-4 py-24 text-primary-foreground sm:px-6 md:py-36">
          <p className="eyebrow">Delivering Trust. Connecting World.</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">Your Trusted Partner in Logistics and Transportation</h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">Delivering dependable logistics solutions through efficiency, reliability, and a commitment to connecting businesses and destinations.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-bright">Get a Quote <ArrowRight className="size-4" aria-hidden /></Link>
            <Link to="/services" className="btn-ghost-light">Explore Our Services</Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Our Services" title="Logistics Solutions for Your Business" intro="Practical, well-coordinated services to move your goods with confidence." />
          <ServicesGrid />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Why Choose RAM Logistics" title="What Our Clients Can Count On" center />
          <Reasons />
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative">
            <img src={warehouse} alt="Warehouse team organising cargo pallets" loading="lazy" width={1200} height={912} className="rounded-lg object-cover shadow-xl" />
            <div className="absolute -bottom-4 -right-4 -z-0 hidden h-24 w-24 bg-brand-bright slash-accent sm:block" aria-hidden />
          </div>
          <div>
            <SectionHeading eyebrow="About Us" title="Connecting Businesses Through Reliable Logistics" />
            <p className="mt-5 text-muted-foreground">RAM Logistics is a Thane-based logistics company committed to dependable service and honest partnerships. We help businesses move their goods with careful coordination and clear communication.</p>
            <ul className="mt-6 space-y-3">
              {["Professional, customer-first approach", "Clear and transparent communication", "Built on long-term trust"].map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium text-brand-deep"><CheckCircle2 className="size-5 text-brand-bright" aria-hidden />{t}</li>
              ))}
            </ul>
            <Link to="/about" className="btn-primary mt-8">More About Us <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
