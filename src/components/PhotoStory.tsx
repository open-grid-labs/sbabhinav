import type { ReactNode } from "react";
import AnimatedSection from "./AnimatedSection";

interface Props {
  media: ReactNode;
  label: string;
  title: string;
  intro: string;
  as?: "h1" | "h2";
  children: ReactNode;
}

// Edge-to-edge media on one side, story text on the other. Media must fill
// its positioned container.
export default function PhotoStory({
  media,
  label,
  title,
  intro,
  as: Heading = "h2",
  children,
}: Props) {
  return (
    <section className="grid lg:grid-cols-2 bg-[var(--color-background)]">
      <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[90vh]">
        {media}
      </div>

      <div className="flex flex-col justify-center px-6 lg:px-12 xl:px-20 py-16 lg:py-24">
        <AnimatedSection>
          <span className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase">
            {label}
          </span>
          <Heading className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-balance text-white mt-4 mb-6">
            {title}
          </Heading>
          <p className="text-white/80 max-w-2xl text-lg leading-relaxed mb-8">
            {intro}
          </p>
        </AnimatedSection>
        {children}
      </div>
    </section>
  );
}
