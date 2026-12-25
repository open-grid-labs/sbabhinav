import type { ReactNode } from "react";
import AnimatedSection from "./AnimatedSection";

interface Props {
  label: ReactNode;
  title: string;
  description?: ReactNode;
  // Standalone pages render their main heading as h1; on the homepage the
  // Hero owns the h1, so sections default to h2.
  as?: "h1" | "h2";
}

function SplitHeading({
  label,
  title,
  description,
  as: Heading = "h2",
}: Props) {
  return (
    <div className="grid lg:grid-cols-[3fr_2fr] gap-6 lg:gap-16 items-end">
      <div>
        <span className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase">
          {label}
        </span>
        <Heading className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-balance text-white mt-4">
          {title}
        </Heading>
      </div>
      {description && (
        <p className="text-white/60 max-w-xl text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export default function SectionHeading(props: Props) {
  return (
    <AnimatedSection className="mb-12 md:mb-16">
      <SplitHeading {...props} />
    </AnimatedSection>
  );
}

// Opening header for standalone pages; not animated, so the h1 is visible
// before JavaScript loads.
export function PageHeader({
  children,
  ...heading
}: Omit<Props, "as"> & { children?: ReactNode }) {
  return (
    <section className="pt-36 md:pt-44 pb-12 md:pb-16 px-6 lg:px-12 bg-[var(--color-background)]">
      <div className="max-w-page mx-auto">
        <SplitHeading as="h1" {...heading} />
        {children}
      </div>
    </section>
  );
}
