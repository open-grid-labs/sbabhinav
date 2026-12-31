import Hero from "@/components/Hero";
import HomeIntro from "@/components/HomeIntro";
import HomeStories from "@/components/HomeStories";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import ProcessSection from "@/components/ProcessSection";
import Portfolio from "@/components/Portfolio";
import CTABanner from "@/components/CTABanner";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <HomeIntro />
      <Marquee />
      <HomeStories />
      <Portfolio />
      <ProcessSection />
      <Services />
      <CTABanner />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
