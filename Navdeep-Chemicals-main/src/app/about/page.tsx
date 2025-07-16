import AboutMainSection from "@/containers/about-container/main-section";
import AboutTeamSection from "@/containers/about-container/team-section";
import AboutTestimonialSection from "@/containers/about-container/testimonial-section";
import AboutTouchSection from "@/containers/about-container/touch-section";
import { FunctionComponent } from "react";

interface AboutProps {}

const About: FunctionComponent<AboutProps> = () => {
  return (
    <main>
      <AboutMainSection />
      <AboutTeamSection />
      <AboutTestimonialSection />
      <AboutTouchSection />
    </main>
  );
};

export default About;
