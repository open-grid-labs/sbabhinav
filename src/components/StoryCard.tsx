import Link from "next/link";
import StoryImage from "./StoryImage";
import { getStoryProject, type Story } from "@/data/stories";

interface StoryCardProps {
  story: Story;
  headingAs?: "h2" | "h3";
  priority?: boolean;
}

export default function StoryCard({
  story,
  headingAs: Heading = "h2",
  priority,
}: StoryCardProps) {
  return (
    <Link href={`/stories/${story.slug}/`} className="group block">
      <div className="aspect-[3/2] rounded-2xl overflow-hidden">
        <StoryImage
          story={story}
          image={story.hero}
          sizes="(min-width: 768px) 50vw, 100vw"
          priority={priority}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <p className="text-[var(--color-accent)] text-xs tracking-[0.2em] uppercase mt-6">
        {getStoryProject(story).name} · {story.venue}
      </p>
      <Heading className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl xl:text-4xl text-balance text-white mt-3 group-hover:text-[var(--color-accent)] transition-colors">
        {story.title}
      </Heading>
      <p className="text-white/60 leading-relaxed mt-3">{story.intro[0]}</p>
    </Link>
  );
}
