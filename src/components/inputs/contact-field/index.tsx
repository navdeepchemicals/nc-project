import "./style.css";
import { ChangeEvent, FunctionComponent } from "react";

interface ContactFieldProps {
  id: string;
  value: string;
  type: string;
  placeholder: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

const ContactField: FunctionComponent<ContactFieldProps> = ({
  id,
  value,
  type,
  placeholder,
  onChange,
}) => {
  return (
    <input
      id={id}
      name={placeholder}
      className="contact-field"
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
    />
  );
};

export default ContactField;
