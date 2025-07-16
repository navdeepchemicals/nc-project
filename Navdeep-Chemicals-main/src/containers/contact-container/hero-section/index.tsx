import Label from "@/components/label";
import "./style.css";
import { FunctionComponent } from "react";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: "600" });

interface ContactHeroSectionProps {}

const ContactHeroSection: FunctionComponent<ContactHeroSectionProps> = () => {
  return (
    <section className="contact-hero-section">
      <div>
        <Label>CONTACT US</Label>
      </div>
      <span className={`contact-hero-section-header ${poppins.className}`}>
        Get in touch with us
      </span>
      <span className="contact-hero-section-content">
        If you have any queries you can reach us by following
      </span>
    </section>
  );
};

export default ContactHeroSection;
