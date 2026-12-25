import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { PageHeader } from "@/components/SectionHeading";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import FilmGrid from "@/components/FilmGrid";
import { films } from "@/data/films";
import PageSections, {
  BookingCTA,
  RelatedLinks,
} from "@/components/PageSections";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

const BASE = "https://sbabhinav.com";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const title =
    service.metaTitle ??
    `${service.title} in Himachal Pradesh | Stories by Abhinav`;
  const description = service.metaDescription ?? service.shortDescription;
  return {
    title,
    description,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      title,
      description,
      url: `${BASE}/services/${service.slug}/`,
      images: [service.heroImage],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = (
    service.relatedProjects
      ? projects.filter((p) => service.relatedProjects!.includes(p.slug))
      : projects.filter((p) => p.category === service.category)
  ).slice(0, 3);
  const contactHref = service.contactType
    ? `/contact/?type=${encodeURIComponent(service.contactType)}`
    : "/contact/";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.heading ?? service.title,
    serviceType: service.title,
    description: service.metaDescription ?? service.shortDescription,
    url: `${BASE}/services/${service.slug}/`,
    provider: { "@id": `${BASE}/#business` },
    areaServed: { "@type": "State", name: "Himachal Pradesh" },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <PageHeader
        label="Photography Service"
        title={service.heading ?? service.title}
        description={service.intro ?? service.shortDescription}
      />

      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-page mx-auto grid lg:grid-cols-2 gap-12 xl:gap-24 items-center">
          <div className="image-hover-zoom aspect-[4/3] lg:aspect-square">
            <img
              src={service.heroImage}
              alt={service.heroAlt ?? service.title}
              width={service.heroImageWidth}
              height={service.heroImageHeight}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl xl:text-4xl text-white mb-6">
              What to Expect
            </h2>
            <ul className="space-y-4 mb-12">
              {service.whatToExpect.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-white/60 xl:text-lg leading-relaxed"
                >
                  <span className="text-[var(--color-accent)] shrink-0">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={contactHref}
              className="inline-block rounded-full px-10 py-4 bg-[var(--color-accent)] text-black text-base font-medium hover:bg-[var(--color-accent-light)] transition-all duration-300"
            >
              Enquire About {service.title}
            </a>
          </div>
        </div>

        {service.sections && <PageSections sections={service.sections} />}
      </section>

      {service.showFilms && (
        <FilmGrid films={films} heading="Our Wedding Films" />
      )}

      {service.faqs && <FAQSection faqs={service.faqs} />}

      <ProcessSection />

      {related.length > 0 && (
        <section className="px-6 lg:px-12 py-16 md:py-24 bg-[var(--color-surface)]">
          <div className="max-w-page mx-auto">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl xl:text-4xl text-white mb-10">
              {service.relatedHeading ?? `Recent ${service.title} Stories`}
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {related.map((project) => (
                <a
                  key={project.slug}
                  href={`/portfolio/${project.slug}/`}
                  className="group relative rounded-2xl overflow-hidden block"
                >
                  <div className="image-hover-zoom aspect-[4/5]">
                    <img
                      src={project.cover}
                      alt={project.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-[family-name:var(--font-playfair)] text-lg text-white">
                      {project.name}
                    </h3>
                    <p className="text-white/50 text-xs mt-1">
                      {project.location}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.closing && (
        <BookingCTA text={service.closing} href={contactHref} />
      )}

      {service.relatedLinks && (
        <section className="px-6 lg:px-12 pb-24">
          <RelatedLinks links={service.relatedLinks} />
        </section>
      )}

      <Footer />
    </main>
  );
}