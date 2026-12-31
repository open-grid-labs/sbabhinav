"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Logo from "./Logo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about/" },
  { name: "Services", href: "/services/" },
  { name: "Portfolio", href: "/portfolio/" },
  { name: "Stories", href: "/stories/" },
  { name: "Blog", href: "/blog/" },
  { name: "Testimonials", href: "/#testimonials" },
  { name: "Contact", href: "/contact/" },
];

// Darker glass once page content scrolls behind the floating bar.
const GLASS = "bg-black/60 backdrop-blur-xl border-white/10";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    const normalizedHref = href.replace(/\/$/, "");
    const normalizedPathname = pathname.replace(/\/$/, "");
    return normalizedPathname.startsWith(normalizedHref);
  };

  const highlighted =
    hovered ?? navLinks.find((link) => isActive(link.href))?.name;

  return (
    <MotionConfig reducedMotion="user">
      <nav
        className="nav-enter fixed top-0 left-0 right-0 z-50 px-4 lg:px-12 pt-4 lg:pt-6 pointer-events-none"
      >
        <div className="max-w-page mx-auto flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-x-2 xl:gap-x-4 *:pointer-events-auto">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className={`justify-self-start flex items-center h-12 rounded-full px-4 lg:-ml-4 border transition-colors duration-200 ${
              scrolled && !mobileOpen ? GLASS : "border-transparent"
            }`}
            aria-label="Stories by Abhinav — Home"
          >
            <Logo />
          </Link>

          <div
            onMouseLeave={() => setHovered(null)}
            className={`hidden lg:flex items-center h-12 px-1.5 rounded-full border transition-colors duration-200 ${
              scrolled ? GLASS : "bg-white/15 backdrop-blur-md border-white/15"
            }`}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                onMouseEnter={() => setHovered(link.name)}
                className={`relative flex items-center h-9 px-2 xl:px-3.5 2xl:px-5 rounded-full text-sm xl:text-[0.9375rem] transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {highlighted === link.name && (
                  <motion.span
                    layoutId="nav-highlight"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    className="absolute inset-0 rounded-full bg-white/15"
                  />
                )}
                <span className="relative">{link.name}</span>
              </Link>
            ))}
          </div>

          <Link
            href="/contact/"
            className="hidden lg:flex justify-self-end items-center h-12 px-5 xl:px-6 rounded-full whitespace-nowrap bg-[var(--color-accent)] text-black text-[0.9375rem] font-medium hover:bg-[var(--color-accent-light)] transition-colors duration-200"
          >
            Book Now
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden w-12 h-12 rounded-full border flex flex-col justify-center items-center gap-1.5 transition-colors duration-200 ${
              scrolled || mobileOpen
                ? GLASS
                : "bg-white/15 backdrop-blur-md border-white/15"
            }`}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`block w-5 h-[1.5px] bg-white transition-all duration-200 ${
                mobileOpen ? "rotate-45 translate-y-[7.5px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-white transition-all duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-white transition-all duration-200 ${
                mobileOpen ? "-rotate-45 -translate-y-[7.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a]/98 backdrop-blur-2xl lg:hidden overflow-y-auto flex flex-col px-6 pt-32 pb-12"
          >
            <div className="my-auto flex flex-col items-center gap-6">
              {navLinks.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03, ease: "easeOut" }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`font-[family-name:var(--font-playfair)] text-2xl transition-colors ${
                        active
                          ? "text-[var(--color-accent)]"
                          : "text-white/80 hover:text-[var(--color-accent)]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: navLinks.length * 0.03,
                  ease: "easeOut",
                }}
              >
                <Link
                  href="/contact/"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-block px-8 py-3 rounded-full bg-[var(--color-accent)] text-black text-base font-medium hover:bg-[var(--color-accent-light)] transition-all duration-200"
                >
                  Book Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}