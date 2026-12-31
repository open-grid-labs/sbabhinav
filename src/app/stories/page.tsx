import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { PageHeader } from "@/components/SectionHeading";
import StoryCard from "@/components/StoryCard";
import { stories } from "@/data/stories";

export const metadata: Metadata = {
  title: "Real Wedding Stories from the Himalayas | Stories by Abhinav",
  description:
    "Real weddings in Manali, Dharamshala and Triyuginarayan: how each couple met, where they married and what the day felt like, in words and photographs.",
  alternates: { canonical: "/stories/" },
  openGraph: { url: "https://sbabhinav.com/stories/" },
};

export default function StoriesPage() {
  return (
    <main>
      <PageHeader
        label="Real Weddings"
        title="Their Stories"
        description="How they met, where they married, and what the day looked like."
      />

      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-page mx-auto grid md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16">
          {stories.map((story, i) => (
            <StoryCard key={story.slug} story={story} priority={i === 0} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
