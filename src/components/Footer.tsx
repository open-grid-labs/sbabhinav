import { CONTACT_EMAIL } from "@/constants/contact";
import { locations } from "@/data/locations";
import AnimatedSection from "./AnimatedSection";

const footerLinks = [
  {
    title: "Services",
    links: [
      { name: "Wedding Photography", href: "/services/wedding-photography/" },
      { name: "Pre-Wedding Shoots", href: "/services/pre-wedding-shoot/" },
      { name: "Wedding Films", href: "/services/wedding-films/" },
      { name: "Maternity Shoots", href: "/services/maternity-photoshoot/" },
      { name: "Newborn Photography", href: "/services/newborn-photography/" },
      {
        name: "Mehendi & Haldi",
        href: "/services/mehendi-haldi-photography/",
      },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about/" },
      { name: "Portfolio", href: "/portfolio/" },
      { name: "Stories", href: "/stories/" },
      { name: "Blog", href: "/blog/" },
      { name: "Testimonials", href: "/#testimonials" },
      { name: "Contact Us", href: "/contact/" },
    ],
  },
  {
    title: "Locations",
    links: locations
      .filter((l) => l.group !== "pre-wedding")
      .map((l) => ({ name: l.label, href: `/${l.slug}/` })),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--color-surface)] border-t border-white/5 px-6 lg:px-12">
      <div className="max-w-page mx-auto pt-20 lg:pt-28 pb-8">
        <AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-white/50">
                Wedding photography and films from the heart of Himachal
              </p>
              <p className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl xl:text-6xl leading-tight tracking-tight text-white mt-5">
                Let&apos;s{" "}
                <img
                  src="/projects/service-prewedding.jpg"
                  alt=""
                  width={1100}
                  height={1650}
                  loading="lazy"
                  className="inline-block w-[1.9em] h-[0.85em] rounded-full object-cover object-[50%_45%] align-[-0.08em] mx-1"
                />{" "}
                tell
                <br />
                your <span className="italic text-gradient pr-1">story</span>
              </p>
              <a
                href="/contact/"
                className="inline-block mt-8 rounded-full px-8 py-3 bg-[var(--color-accent)] text-black font-medium hover:bg-[var(--color-accent-light)] transition-colors duration-300"
              >
                Check Availability
              </a>
              <address className="not-italic text-white/60 leading-relaxed mt-10 space-y-1">
                <a
                  href="tel:+918261814200"
                  className="block w-fit hover:text-[var(--color-accent)] transition-colors duration-300"
                >
                  +91 82618 14200
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="block w-fit hover:text-[var(--color-accent)] transition-colors duration-300"
                >
                  {CONTACT_EMAIL}
                </a>
                <span className="block">
                  Sundernagar, Himachal Pradesh, India
                </span>
              </address>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-12 lg:pt-10">
              {footerLinks.map((group) => (
                <div key={group.title}>
                  <h4 className="text-white/40 text-lg mb-5">{group.title}</h4>
                  <ul className="space-y-3">
                    {group.links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="text-white/80 hover:text-[var(--color-accent)] transition-colors duration-300"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <div className="border-t border-white/15 mt-16 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-5 text-sm">
          <p className="text-white/60">
            &copy; {new Date().getFullYear()} Stories by Abhinav. All rights
            reserved. Photographs may not be used without permission.{" "}
            <a
              href="/privacy-policy/"
              className="underline underline-offset-4 hover:text-[var(--color-accent)] transition-colors duration-300"
            >
              Privacy Policy
            </a>
          </p>
          <a
            href="#"
            className="w-fit shrink-0 italic text-white/80 hover:text-[var(--color-accent)] transition-colors duration-300"
          >
            Scroll to the top
          </a>
        </div>
      </div>
    </footer>
  );
}
