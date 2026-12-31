import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedSection from "@/components/AnimatedSection";
import FilmGrid from "@/components/FilmGrid";
import Footer from "@/components/Footer";
import StoryImage from "@/components/StoryImage";
import StoryLightbox, { StoryPhotoButton } from "@/components/StoryLightbox";
import { films } from "@/data/films";
import {
  getStoryImages,
  getStoryPhoto,
  getStoryProject,
  stories,
} from "@/data/stories";

const BASE = "https://sbabhinav.com";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) return {};
  return {
    title: story.metaTitle,
    description: story.description,
    alternates: { canonical: `/stories/${story.slug}/` },
    openGraph: {
      title: story.metaTitle,
      description: story.description,
      url: `${BASE}/stories/${story.slug}/`,
      type: "article",
      publishedTime: story.date,
      images: [getStoryPhoto(story, story.hero.photo).full],
    },
  };
}

export default async function StoryPage({ params }: PageProps) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();

  const project = getStoryProject(story);
  const storyFilms = films.filter((f) => f.project === story.project);
  const nextStory = stories[(stories.indexOf(story) + 1) % stories.length];
  const lightboxImages = getStoryImages(story).map(({ photo, alt }) => ({
    src: getStoryPhoto(story, photo).full,
    alt,
  }));
  const url = `${BASE}/stories/${story.slug}/`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Stories", item: `${BASE}/stories/` },
      { "@type": "ListItem", position: 3, name: project.name, item: url },
    ],
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.description,
    datePublished: story.date,
    url,
    image: `${BASE}${getStoryPhoto(story, story.hero.photo).full}`,
    author: { "@type": "Person", name: "Abhinav", url: `${BASE}/about/` },
    publisher: { "@id": `${BASE}/#business` },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />

      <StoryLightbox images={lightboxImages}>
        <header className="pt-36 md:pt-44 px-6 lg:px-12">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-[var(--color-accent)] text-xs tracking-[0.2em] uppercase">
              {project.name} · {story.venue}
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-balance text-white mt-5">
              {story.title}
            </h1>
            <nav className="text-white/50 text-sm mt-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[var(--color-accent)]">
                Home
              </Link>{" "}
              /{" "}
              <Link href="/stories/" className="hover:text-[var(--color-accent)]">
                Stories
              </Link>
            </nav>
          </div>
          <StoryPhotoButton
            src={getStoryPhoto(story, story.hero.photo).full}
            className="max-w-page mx-auto rounded-2xl mt-12"
          >
            <StoryImage
              story={story}
              image={story.hero}
              sizes="100vw"
              priority
              className="w-full aspect-[3/2] lg:aspect-[2/1] object-cover"
            />
          </StoryPhotoButton>
        </header>

        <div className="px-6 lg:px-12 py-16 md:py-24">
          <div className="max-w-3xl mx-auto space-y-5">
            {story.intro.map((paragraph) => (
              <p key={paragraph} className="text-white/80 text-xl xl:text-2xl leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {story.sections.map((section) => (
            <section key={section.heading} className="mt-20 md:mt-28">
              <AnimatedSection className="max-w-3xl mx-auto">
                <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl xl:text-5xl text-balance text-white mb-6">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-white/70 text-lg xl:text-xl leading-relaxed mb-5">
                    {paragraph}
                  </p>
                ))}
              </AnimatedSection>
              <div className="max-w-6xl mx-auto mt-10 space-y-3 md:space-y-4">
                {section.rows.map((row) => (
                  <div key={row[0].photo} className="flex gap-3 md:gap-4">
                    {row.map((image) => {
                      const { full, w, h } = getStoryPhoto(story, image.photo);
                      return (
                        // Growing by aspect ratio keeps every photo in a row the same height, uncropped.
                        <div key={image.photo} className="min-w-0" style={{ flex: `${w / h} 1 0%` }}>
                          <StoryPhotoButton src={full} className="rounded-xl group/photo">
                            <StoryImage
                              story={story}
                              image={image}
                              sizes={`(min-width: 1152px) ${Math.round(1152 / row.length)}px, ${Math.round(100 / row.length)}vw`}
                              className="w-full h-auto transition-transform duration-500 group-hover/photo:scale-[1.03]"
                            />
                          </StoryPhotoButton>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </StoryLightbox>

      {storyFilms.length > 0 && <FilmGrid films={storyFilms} heading="Watch the Film" />}

      <section className="px-6 lg:px-12 pb-24 text-center">
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={`/portfolio/${project.slug}/`}
            className="rounded-full px-8 py-3 border border-white/20 text-white hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors duration-300"
          >
            See All {project.count} Photos
          </Link>
          <Link
            href="/contact/"
            className="rounded-full px-8 py-3 bg-[var(--color-accent)] text-black font-medium hover:bg-[var(--color-accent-light)] transition-colors duration-300"
          >
            Tell Us Your Story
          </Link>
        </div>
        <Link
          href={story.guide.href}
          className="inline-block mt-8 text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-light)] transition-colors"
        >
          {story.guide.label}
        </Link>
        <p className="text-white/50 mt-16">Next story</p>
        <Link
          href={`/stories/${nextStory.slug}/`}
          className="inline-block font-[family-name:var(--font-playfair)] text-2xl md:text-4xl text-balance text-white mt-3 hover:text-[var(--color-accent)] transition-colors"
        >
          {nextStory.title}
        </Link>
      </section>

      <Footer />
    </main>
  );
}
