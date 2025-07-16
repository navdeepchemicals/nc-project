import "./style.css";
import { FunctionComponent } from "react";
import About1 from "@/public/images/about-1.png";
import Image from "next/image";
import SeeMoreIcon from "@/components/icons/see_more_icon";
import { Poppins } from "next/font/google";

// Import your client logos
// import Client1 from "@/public/clients/akzonobel.png";
// import Client2 from "@/public/clients/basf.png";
// import Client3 from "@/public/clients/clariant.png";
// import Client4 from "@/public/clients/dow.png";
// import Client5 from "@/public/clients/dupont.png";
// import Client6 from "@/public/clients/evonik.png";
// import Client7 from "@/public/clients/ineos.png";
// import Client8 from "@/public/clients/lanxess.png";
// import Client9 from "@/public/clients/lg-chem.png";
// import Client10 from "@/public/clients/pidilite.png";

const poppins = Poppins({ subsets: ["latin"], weight: "600" });

interface AboutTestimonialSectionProps {}

const AboutTestimonialSection: FunctionComponent<
  AboutTestimonialSectionProps
> = () => {
  // const clientLogos = [
  //   Client1,
  //   Client2,
  //   Client3,
  //   Client4,
  //   Client5,
  //   Client6,
  //   Client7,
  //   Client8,
  //   Client9,
  //   Client10,
  // ];

  return (
    <section className="about-testimonial-section">
      <div className="about-testimonial-one">
        <span className="about-testimonial-title">TESTIMONIALS</span>
        <span className={`about-testimonial-one-subtitle ${poppins.className}`}>
          What our clients say about us
        </span>
        <div className="about-testimonial-one-messages">
          <div className="about-testimonial-one-messages-left">
            <p className="about-testimonial-one-messages-left-message">
              Navdeep Chemicals has been a consistently reliable source of high-purity specialty chemicals.
              Their professionalism, technical expertise, and responsiveness have exceeded our expectations.
              What sets them apart is their unwavering commitment to quality and customer satisfaction. 
              We consider them not just a dependable supplier, but a strategic partner in our long-term growth.
            </p>
            <span className="about-testimonial-one-messages-left-author">
              Roger Kenter
            </span>
            <span className="about-testimonial-one-messages-left-role">
              Head of Marketing
            </span>
          </div>
          <div className="about-testimonial-one-messages-right">
            <Image src={About1} alt="message" width={300} height={300} />
            <div className="about-testimonial-one-messages-right-arrows">
              <button className="about-testimonial-one-messages-right-arrows-previous">
                <SeeMoreIcon className="color: #171b24" />
              </button>
              <button className="about-testimonial-one-messages-right-arrows-next">
                <SeeMoreIcon className="" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="about-testimonial-two">
              <span className="about-testimonial-title">OUR CLIENTS</span>
              <span className={`about-testimonial-two-content ${poppins.className}`}>
                We have worked with some awesome brands
              </span>
              <div className="about-testimonial-two-clients">
                {clientLogos.map((logo, index) => (
                  <div
                    key={index}
                    className={`about-testimonial-two-clients-client client-${index}`}
                  >
                    <Image
                      src={logo}
                      alt={`Client ${index + 1}`}
                      width={100}
                      height={60}
                      objectFit="contain"
                    />
                  </div>
                ))}
              </div>
            </div> */}
          </section>
        );
      };

export default AboutTestimonialSection;
