import ArrowRight from "@/components/icons/arrow_right";
import "./style.css";
import { FunctionComponent } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: "500" });

interface AboutTouchSectionProps {}

const AboutTouchSection: FunctionComponent<AboutTouchSectionProps> = () => {
  return (
    <section className="about-touch-section">
      <span className="about-touch-label">CONTACT US</span>
      <div className="about-touch-main">
        <span className={`about-touch-main-question ${poppins.className}`}>
          Do you have an awesome project in mind?
        </span>
        <Link className="about-touch-main-button" href="/contact">
          GET IN TOUCH <ArrowRight />
        </Link>
      </div>
    </section>
  );
};

export default AboutTouchSection;
