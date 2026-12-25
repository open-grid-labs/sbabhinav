import AnimatedSection from "./AnimatedSection";

const stats = [
  { number: "6+", label: "Years of Craft" },
  { number: "500+", label: "Stories Captured" },
  { number: "20+", label: "Cities Covered" },
  { number: "20+", label: "Team Members" },
];

export default function StudioCredentials() {
  return (
    <>
      <AnimatedSection delay={0.12} className="mt-8">
        <div className="inline-flex items-center gap-3 rounded-2xl border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5 px-5 py-3">
          <svg
            className="w-6 h-6 text-[var(--color-accent)] shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
            />
          </svg>
          <div className="text-left">
            <div className="text-white text-sm font-medium">
              WedMeGood User&apos;s Choice Award
            </div>
            <div className="text-white/40 text-xs">
              Chosen among 1000+ creators nationwide
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.16} className="mt-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-[family-name:var(--font-playfair)] text-3xl xl:text-5xl text-[var(--color-accent)]">
                {stat.number}
              </div>
              <div className="text-white/40 text-xs tracking-widest uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </>
  );
}
