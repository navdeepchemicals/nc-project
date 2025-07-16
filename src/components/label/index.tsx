import "./style.css";
import { FunctionComponent, ReactNode } from "react";

interface LabelProps {
  children: ReactNode;
}

const Label: FunctionComponent<LabelProps> = ({ children }) => {
  return (
    <span className="label-text">
      {children}
      <hr className="label-divider" />
    </span>
  );
};

export default Label;
