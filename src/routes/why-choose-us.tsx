import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHeading, Reasons, CTASection } from "@/components/site/Sections";

export const Route = createFileRoute("/why-choose-us")({
  head: () => ({ meta: [ { title: "Why Choose RAM Logistics | Reliable Logistics Partner" }, { name: "description", content: "Reliability, professional service and transparent communication — why businesses choose RAM Logistics." }, { property: "og:title", content: "Why Choose RAM Logistics | Reliable Logistics Partner" }, { property: "og:description", content: "Reliability, professional service and transparent communication — why businesses choose RAM Logistics." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Why,
});

function Why() {
  return (
    <>
      <PageHero eyebrow="Why Choose Us" title="A Logistics Partner You Can Trust" intro="We focus on the qualities that matter most when your goods are on the move." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Our Strengths" title="What Sets Us Apart" center />
          <Reasons />
        </div>
      </section>
      <CTASection />
    </>
  );
}
