import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { PageHeader } from "@/components/SectionHeading";
import ProjectGallery from "@/components/ProjectGallery";
import FilmGrid from "@/components/FilmGrid";
import { films } from "@/data/films";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { stories } from "@/data/stories";
import { getProjectStory } from "@/lib/project-story";

const BASE = "https://sbabhinav.com";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  
  if (!project) return {};
  
  return {
    title: `${project.name} — ${project.category} in ${project.location}`,
    description: `${project.count} photographs from ${project.name}'s ${project.category.toLowerCase()} in ${project.location}, shot by Stories by Abhinav.`,
    alternates: { canonical: `/portfolio/${project.slug}/` },
    openGraph: {
      url: `${BASE}/portfolio/${project.slug}/`,
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  
  if (!project) notFound();

  const service = services.find((s) => s.category === project.category);
  const story = getProjectStory(project, projects);
  const weddingStory = stories.find((s) => s.project === project.slug);
  const projectFilms = films.filter((f) => f.project === project.slug);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: `${BASE}/portfolio/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: `${BASE}/portfolio/${project.slug}/`,
      },
    ],
  };

  const imageGallery = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${project.name} — ${project.category}`,
    about: `${project.category} in ${project.location}`,
    image: project.photos.slice(0, 20).map((p) => `${BASE}${p.full}`),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallery) }}
      />

      <PageHeader
        label={`${project.category} · ${project.location}`}
        title={project.name}
        description={`${project.count} photographs from ${project.name}'s ${project.category.toLowerCase()} in ${project.location}, captured by Stories by Abhinav.`}
      >
        <nav className="text-white/30 text-xs mt-6" aria-label="Breadcrumb">
          <a href="/" className="hover:text-[var(--color-accent)]">
            Home
          </a>{" "}
          /{" "}
          <a href="/portfolio/" className="hover:text-[var(--color-accent)]">
            Portfolio
          </a>{" "}
          / {project.name}
        </nav>
      </PageHeader>

      <section className="px-6 lg:px-12 pb-12">
        <div className="max-w-3xl mx-auto space-y-4">
          {story.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="text-white/50 xl:text-lg leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
          {weddingStory && (
            <a
              href={`/stories/${weddingStory.slug}/`}
              className="inline-block text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-light)] transition-colors"
            >
              Read {project.name}&apos;s story
            </a>
          )}
        </div>
      </section>

      <section className="px-4 md:px-6 lg:px-12 pb-16">
        <ProjectGallery photos={project.photos} projectName={project.name} />
      </section>

      {projectFilms.length > 0 && (
        <FilmGrid
          films={projectFilms}
          heading={projectFilms.length > 1 ? "Watch the Films" : "Watch the Film"}
        />
      )}

      {service && (
        <section className="px-6 lg:px-12 pb-24 text-center">
          <p className="text-white/50 mb-6">
            Planning your own {service.title.toLowerCase()}?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`/services/${service.slug}/`}
              className="rounded-full px-8 py-3 border border-white/20 text-white text-base hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-300"
            >
              Explore {service.title}
            </a>
            <a
              href="/contact/"
              className="rounded-full px-8 py-3 bg-[var(--color-accent)] text-black text-base font-medium hover:bg-[var(--color-accent-light)] transition-all duration-300"
            >
              Enquire Now
            </a>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}