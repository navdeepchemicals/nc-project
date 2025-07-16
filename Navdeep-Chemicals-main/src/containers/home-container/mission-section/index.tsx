import "./style.css";
import Label from "@/components/label";
import { FunctionComponent } from "react";
import { MissionData } from "./constant";
import MissionCard from "@/components/cards/mission-card";
import { Poppins } from "next/font/google";
import Image from "next/image";
import aboutImg from "@/public/images/our.png";
import aboutImg2 from "@/public/images/our2.png";
const poppins = Poppins({
  subsets: ["latin"],
  weight: "600",
});

interface HomeMissionSectionProps {}

const HomeMissionSection: FunctionComponent<HomeMissionSectionProps> = () => {
  return (
    <section className="home-mission-section">
      <div className="home-mission-body">
        <Label>OUR MISSION</Label>
        <span className={`home-mission-header ${poppins.className}`}>
          Pioneer in export of speciality chemicals from India
        </span>
        <span className="home-mission-description">
          Our mission is to export specialty chemicals from India, contributing
          to India&apos;s reputation as a source of high-quality chemical
          products, and fostering global partnerships through innovation and
          excellence.
        </span>
        <div className="home-mission-main">
          <div className="home-mission-main-image">
            <Image
              src={aboutImg}
              alt="Mission Image"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="home-mission-main-list">
            {MissionData.map((mission, index) => (
              <MissionCard
                key={index}
                id={index}
                title={mission.title}
                content={mission.content}
              />
            ))}
          </div>
          <div className="home-mission-main-image">
            <Image
              src={aboutImg2}
              alt="Mission Image"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeMissionSection;
