import "./style.css";
import { FunctionComponent } from "react";

interface ContactLocationSectionProps {}

const ContactLocationSection: FunctionComponent<
  ContactLocationSectionProps
> = () => {
  return (
    <section className="contact-location-section">
      <iframe
        className="contact-location-iframe"
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15095.57441442708!2d72.8340908!3d18.936103!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1dc055a519f%3A0x72723f084945760f!2sNavdeep%20Chemicals%20Private%20Limited!5e0!3m2!1sen!2sin!4v1712836577626!5m2!1sen!2sin"
        width="600"
        height="250"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
};

export default ContactLocationSection;
