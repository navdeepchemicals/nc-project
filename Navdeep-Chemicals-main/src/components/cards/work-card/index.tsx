import Image, { StaticImageData } from "next/image";
import "./style.css";
import { FunctionComponent } from "react";

interface WorkCardProps {
  index: number;
  image: StaticImageData;
  title: string;
  body: string;
}

const WorkCard: FunctionComponent<WorkCardProps> = ({
  index,
  image,
  title,
  body,
}) => {
  return (
    <div className="work-card">
      <Image
        className="work-card-image"
        src={image}
        alt="image"
        width={0}
        height={index === 0 ? 270 : index === 1 ? 343 : 445}
      />
      <span className="work-card-title">{title}</span>
      <span className="work-card-body">{body}</span>
    </div>
  );
};

export default WorkCard;
