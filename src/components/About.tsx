import AnimatedSection from "./AnimatedSection";
import PhotoStory from "./PhotoStory";
import StudioCredentials from "./StudioCredentials";

export default function About() {
  return (
    <PhotoStory
      as="h1"
      media={
        <img
          src="/projects/abhinav.jpg"
          alt="Abhinav, founder and photographer of Stories by Abhinav"
          width={1352}
          height={1690}
          className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
        />
      }
      label="The Artist Behind the Lens"
      title="Meet Abhinav"
      intro="A mechanical engineer by degree, a storyteller by calling — Abhinav turned a college hobby into one of the country's most trusted photography studios."
    >
      <AnimatedSection delay={0.08}>
        <div className="space-y-5 text-white/60 leading-relaxed max-w-2xl">
          <p>
            Photography began as a passion during my engineering days — a
            camera, a curiosity, and a refusal to stop learning. What
            started as a one-person hobby in 2020 has, over six years,
            grown into a fully bootstrapped studio with 20+ in-house
            creatives and editors working together for a seamless,
            end-to-end experience.
          </p>
          <p>
            Entirely self-taught, I&apos;ve photographed over 500 stories
            across more than 20 cities — weddings, pre-weddings, maternity
            shoots, and beyond. Every frame is chased with the same obsession
            for detail that drew me to this craft in the first place.
          </p>
          <p>
            That dedication has been recognized nationally: featured on
            leading platforms like WedMeGood, where we were honored with
            the <span className="text-white/90 font-medium">User&apos;s
            Choice Award</span> among thousands of creators. But the
            trust of every couple and client remains the award I value
            most.
          </p>
        </div>
      </AnimatedSection>
      <StudioCredentials />
    </PhotoStory>
  );
}
