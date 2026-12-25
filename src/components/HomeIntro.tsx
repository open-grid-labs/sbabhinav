import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import { momentSlides } from "@/data/slideshows";
import PhotoSlideshow from "./PhotoSlideshow";
import PhotoStory from "./PhotoStory";
import StudioCredentials from "./StudioCredentials";

export default function HomeIntro() {
  return (
    <PhotoStory
      media={<PhotoSlideshow slides={momentSlides} />}
      label="Real Moments, Real People"
      title="The Quiet Moments Matter Too"
      intro="Eyes closed for a blessing. Fresh mehendi, a smile shared up close. Some of the most beautiful parts of a wedding happen when nobody is posing."
    >
      <AnimatedSection delay={0.08}>
        <div className="space-y-5 text-white/60 leading-relaxed max-w-2xl">
          <p>
            We photograph the grand celebrations and the small, unguarded
            seconds in between, so your album feels the way the day did.
          </p>
          <p>
            Based in Sundernagar, our team of photographers, filmmakers and
            editors covers weddings, pre-weddings and family milestones across
            Himachal Pradesh and beyond.
          </p>
        </div>
        <Link
          href="/about/"
          className="inline-block mt-8 pb-1 border-b border-[var(--color-accent)] text-[var(--color-accent)] text-sm tracking-widest uppercase hover:text-[var(--color-accent-light)] transition-colors duration-300"
        >
          Meet the photographer
        </Link>
      </AnimatedSection>
      <StudioCredentials />
    </PhotoStory>
  );
}
