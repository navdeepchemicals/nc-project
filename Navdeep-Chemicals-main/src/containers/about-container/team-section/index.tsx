import "./style.css";
import { FunctionComponent } from "react";
import Label from "@/components/label";
import { TeamMembers } from "./constant";
import TeamCard from "@/components/cards/team-card";
import { Poppins } from "next/font/google";
import Image from "next/image";
import DeepakBhaiImg from "@/public/images/deepakBhai-img.png";

const poppins = Poppins({ subsets: ["latin"], weight: "600" });

interface AboutTeamSectionProps {}

const AboutTeamSection: FunctionComponent<AboutTeamSectionProps> = () => {
  return (
    <section className="about-team-section">
      <div>
        <Label>Our Leader</Label>
      </div>
      <span className={`about-team-title ${poppins.className}`}>
        Deepak V. Bhimani
      </span>
      <p className="about-team-paragraph">
        Navdeep Chemicals Private Limited is speciality chemicals manufacturing
        company like Para Toluene Sulphonic Acid, Paratoluene Sulfonic Acid
        (PTSA), Ethylene Urea, Textile Finishing Chemicals, Corrosion
        Inhibitors, Oilfield chemicals, Fatty Acid Derivatives, Biocides,
        Amphoteric Surfactants, and other speciality chemicals. 
      </p>

      <div className="about-team-img-section">
        <div className="about-team-left-part">
          <Image src={DeepakBhaiImg} alt="Deepak V. Bhimani Image"/>
        </div>
        <div className="about-team-right-part">
        Mr. Deepak V.
        Bhimani has done his graduation and post graduation from Lowell
        Technological Institute, Lowell, Massachusetts in U.S.A. in the field of
        Textile Chemistry.
        <br /><br />
        He was a founder Managing Partner of a chemical factory established in 1964 in Ambernath near Bombay, manufacturing chemicals for textile and allied products.
        <br />
        <br />
        He has served on various committees of Indian Chemicals Manufactures Association and Indian Speciality Chemical Manufactures Association and has been its Vice President during 1977-78. Our products have followed our reputation, to countries like U.S., U.K., Germany, France, Taiwan, Australia, Saudi Arabia, U.A.E., Thailand and many more. Indeed, we have pioneered in export of speciality chemicals from India, for which the CHEMEXCIL honoured us with a Certificate of Merit for outstanding export performance in 1989-90. 
        </div>
      </div>
      {/* <div className="about-team-members">
        {TeamMembers.map((member, index) => (
          <TeamCard
            key={index}
            image={member.image}
            name={member.name}
            role={member.role}
          />
        ))}
      </div> */}
    </section>
  );
};

export default AboutTeamSection;
