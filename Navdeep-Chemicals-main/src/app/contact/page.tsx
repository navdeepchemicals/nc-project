import ContactFormSection from "@/containers/contact-container/form-section";
import ContactHeroSection from "@/containers/contact-container/hero-section";
import ContactLocationSection from "@/containers/contact-container/location-section";
import { FunctionComponent } from "react";

interface ContactProps {}

const Contact: FunctionComponent<ContactProps> = () => {
  return (
    <main>
      <ContactHeroSection />
      <ContactFormSection />
      <ContactLocationSection />
    </main>
  );
};

export default Contact;
