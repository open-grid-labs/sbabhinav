import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Photography Services | Stories by Abhinav",
  description:
    "Wedding photography and films, pre-wedding, maternity, newborn, and mehendi & haldi services from Stories by Abhinav, based in Himachal Pradesh.",
  alternates: { canonical: "/services/" },
  openGraph: { url: "https://sbabhinav.com/services/" },
};

export default function ServicesPage() {
  return (
    <main>
      <div className="h-24 bg-[var(--color-surface)]" />
      <Services headingAs="h1" />
      <Footer />
    </main>
  );
}