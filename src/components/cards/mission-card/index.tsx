import "./style.css";
import { FunctionComponent } from "react";

import CircleTickIcon from "@/components/icons/circle_tick_icon";

interface MissionCardProps {
  id: number;
  title: string;
  content: string;
}

const MissionCard: FunctionComponent<MissionCardProps> = ({
  id,
  title,
  content,
}) => {
  return (
    <div className={`mission-card ${id === 2 && "disable-border"}`}>
      <div className="mission-card-icon">
        <CircleTickIcon />
      </div>

      <div className="mission-card-data">
        <span className="mission-card-data-title">{title}</span>
        <span className="mission-card-data-content">{content}</span>
      </div>
    </div>
  );
};

export default MissionCard;
