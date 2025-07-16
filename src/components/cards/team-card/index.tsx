import Image, { StaticImageData } from "next/image";
import "./style.css";
import { FunctionComponent } from "react";

interface TeamCardProps {
  image: StaticImageData;
  name: string;
  role: string;
}

const TeamCard: FunctionComponent<TeamCardProps> = ({ image, name, role }) => {
  return (
    <div className="team-card">
      <Image
        className="team-card-image"
        src={image}
        alt="name"
        width={259}
        height={300}
      />
      <span className="team-card-name">{name}</span>
      <span className="team-card-role">{role}</span>
    </div>
  );
};

export default TeamCard;
