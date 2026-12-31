import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import StoryCard from "./StoryCard";
import { stories } from "@/data/stories";

export default function HomeStories() {
  return (
    <section
      id="stories"
      className="py-24 md:py-32 px-6 lg:px-12 bg-[var(--color-surface)]"
    >
      <div className="max-w-page mx-auto">
        <SectionHeading
          label="Real Weddings"
          title="The Stories Behind the Photos"
          description="An office romance, a café in Manali, a friend in common. Read how our couples met, and how they got married in the mountains."
        />
        <div className="grid md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16">
          {stories.slice(0, 4).map((story) => (
            <AnimatedSection key={story.slug}>
              <StoryCard story={story} headingAs="h3" />
            </AnimatedSection>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link
            href="/stories/"
            className="inline-block rounded-full px-8 py-3 border border-white/20 text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors duration-300"
          >
            Read All Stories
          </Link>
        </div>
      </div>
    </section>
  );
}
