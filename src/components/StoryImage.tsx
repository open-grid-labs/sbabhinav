import { getStoryPhoto, type Story, type StoryPhoto } from "@/data/stories";

interface StoryImageProps {
  story: Story;
  image: StoryPhoto;
  sizes: string;
  className?: string;
  priority?: boolean;
}

export default function StoryImage({
  story,
  image,
  sizes,
  className,
  priority = false,
}: StoryImageProps) {
  const { thumb, full, w, h } = getStoryPhoto(story, image.photo);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={full}
      srcSet={`${thumb} 640w, ${full} ${w}w`}
      sizes={sizes}
      alt={image.alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
