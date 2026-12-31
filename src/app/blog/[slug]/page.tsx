import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import { blogPosts } from "@/data/blog";
import { OG_IMAGE } from "@/constants/og";

const BASE = "https://sbabhinav.com";

function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.metaTitle ?? post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      url: `${BASE}/blog/${post.slug}/`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated,
      images: [OG_IMAGE],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const { default: Content } = await import(`@/content/blog/${slug}.mdx`);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog/` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${BASE}/blog/${post.slug}/`,
      },
    ],
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: `${BASE}/blog/${post.slug}/`,
    image: `${BASE}${OG_IMAGE.url}`,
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

      <section className="pt-40 pb-12 px-6 lg:px-12 bg-[var(--color-background)]">
        <div className="max-w-5xl mx-auto">
          <span className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase">
            {post.category}
          </span>
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-balance text-white mt-4 mb-6">
            {post.title}
          </h1>
          <p className="text-white/50 text-sm">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && (
              <>
                {" · Updated "}
                <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            )}
          </p>
          <nav className="text-white/50 text-sm mt-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-[var(--color-accent)]">
              Home
            </a>{" "}
            / <a href="/blog/" className="hover:text-[var(--color-accent)]">
              Blog
            </a>
          </nav>
        </div>
      </section>

      <article className="px-6 lg:px-12 pb-16">
        <div className="max-w-5xl mx-auto">
          <Content />
        </div>
      </article>

      {post.faqs && <FAQSection faqs={post.faqs} />}

      <section
        className={`px-6 lg:px-12 ${post.faqs ? "py-24" : "pb-24"} text-center`}
      >
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/portfolio/"
            className="rounded-full px-8 py-3 border border-white/20 text-white text-base hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-300"
          >
            View Portfolio
          </a>
          <a
            href="/contact/"
            className="rounded-full px-8 py-3 bg-[var(--color-accent)] text-black text-base font-medium hover:bg-[var(--color-accent-light)] transition-all duration-300"
          >
            Enquire Now
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}