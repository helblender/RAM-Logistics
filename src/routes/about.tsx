import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Heart } from "lucide-react";
import warehouse from "@/assets/warehouse.jpg";
import { PageHero, SectionHeading, CTASection } from "@/components/site/Sections";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [ { title: "About RAM Logistics | Our Mission & Values" }, { name: "description", content: "Learn about RAM Logistics in Thane West — our mission, vision and commitment to dependable logistics." }, { property: "og:title", content: "About RAM Logistics | Our Mission & Values" }, { property: "og:description", content: "Learn about RAM Logistics in Thane West — our mission, vision and commitment to dependable logistics." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: About,
});

const VALUES = ["Integrity", "Reliability", "Customer Commitment", "Professionalism", "Transparency"];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Delivering Trust. Connecting World." intro="A logistics partner built on professionalism, honest communication and lasting relationships." />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Company Overview" title="Who We Are" />
            <p className="mt-5 text-muted-foreground">RAM Logistics is based in Thane West, Maharashtra. We support businesses with transportation and logistics coordination, focusing on doing the job right and keeping clients informed at every step.</p>
            <p className="mt-4 text-muted-foreground">Our commitment to customers is simple: listen carefully, plan thoughtfully and follow through on every promise.</p>
          </div>
          <img src={warehouse} alt="Logistics team at work in a warehouse" loading="lazy" width={1200} height={912} className="rounded-lg shadow-xl" />
        </div>
      </section>
      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          {[
            { icon: Target, t: "Our Mission", d: "To deliver dependable logistics services through professionalism, customer commitment, and trusted business relationships." },
            { icon: Eye, t: "Our Vision", d: "To build lasting partnerships by connecting businesses through reliable and efficient logistics solutions." },
            { icon: Heart, t: "Our Commitment", d: "To treat every shipment as important and every client as a long-term partner." },
          ].map((c) => (
            <div key={c.t} className="rounded-lg border-t-4 border-brand-bright bg-background p-8 shadow-sm">
              <c.icon className="size-8 text-brand" aria-hidden />
              <h2 className="mt-4 text-xl font-bold text-brand-deep">{c.t}</h2>
              <p className="mt-3 text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Core Values" title="What Guides Us" center />
          <ul className="mt-10 flex flex-wrap justify-center gap-4">
            {VALUES.map((v) => <li key={v} className="rounded-full border-2 border-brand px-6 py-3 font-semibold text-brand">{v}</li>)}
          </ul>
        </div>
      </section>
      <CTASection />
    </>
  );
}
