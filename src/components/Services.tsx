"use client";

import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";
import { services } from "@/data/services";

export default function Services({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="services" className="py-24 md:py-32 px-6 lg:px-12 bg-[var(--color-surface)]">
      <div className="max-w-page mx-auto">
        <SectionHeading
          as={headingAs}
          label="What We Do"
          title="Our Services"
          description="Every genre demands its own language. We speak them all fluently — from the grandeur of weddings to the precision of real estate."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={(i % 3) * 0.06}>
              <a
                href={`/services/${service.slug}/`}
                className="group relative block"
              >
                <div className="image-hover-zoom aspect-[4/3] xl:aspect-[4/5]">
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    width={service.heroImageWidth}
                    height={service.heroImageHeight}
                    className="w-full h-full object-cover"
                  />
                </div>

                {service.category && (
                  <span className="absolute top-4 right-4 bg-[var(--color-accent)] text-black text-[0.625rem] tracking-widest uppercase rounded-full px-3 py-1 font-medium">
                    {service.category}
                  </span>
                )}

                <div className="pt-5">
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl xl:text-3xl text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-white/60 text-sm xl:text-base leading-relaxed line-clamp-3 group-hover:text-white/70 transition-colors duration-300">
                    {service.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[var(--color-accent)] text-xs tracking-widest uppercase group-hover:text-[var(--color-accent-light)] transition-colors duration-300">
                    <span>Learn More</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}