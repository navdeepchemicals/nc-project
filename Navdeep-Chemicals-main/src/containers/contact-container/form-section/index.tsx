"use client";

import ContactField from "@/components/inputs/contact-field";
import "./style.css";
import { ChangeEvent, FunctionComponent, useState } from "react";
import ArrowRight from "@/components/icons/arrow_right";
import { SenderType } from "@/types/sender_type";
import { FadeLoader } from "react-spinners";

interface ContactFormSectionProps {}

const ContactFormSection: FunctionComponent<ContactFormSectionProps> = () => {
  const [sender, setSender] = useState<SenderType>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setError("");
    setSender({ ...sender, [event.target.id]: event.target.value });
  };

  const handleFormSubmitClick = async () => {
    setError("");

    if (sender.name.length === 0) {
      setError("Name is required.");
      return;
    }
    if (sender.email.length === 0) {
      setError("Email is required.");
      return;
    }
    if (sender.phone.length === 0) {
      setError("Phone number is required.");
      return;
    }
    if (sender.message.length === 0) {
      setError("Message is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender.email)) {
      setError("Email ID is invalid.");
      return;
    }
    if (!/^[0-9]{10}$/.test(sender.phone)) {
      setError("Phone number is invalid.");
      return;
    }

    setLoading(true);

    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: sender.name,
        email: sender.email,
        phone: sender.phone,
        message: sender.message,
      }),
    });

    if (response.status === 200) {
      setSender({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    }
    setLoading(false);
  };

  return (
    <section className="contact-form-section">
      <div className="contact-form-main">
        <ContactField
          id="name"
          type="text"
          value={sender.name}
          placeholder="Your name"
          onChange={handleFieldChange}
        />
        <ContactField
          id="email"
          type="text"
          value={sender.email}
          placeholder="Email address"
          onChange={handleFieldChange}
        />
        <ContactField
          id="phone"
          type="text"
          value={sender.phone}
          placeholder="Phone number"
          onChange={handleFieldChange}
        />
        <textarea
          id="message"
          className="contact-form-textarea"
          value={sender.message}
          placeholder="Message"
          onChange={handleFieldChange}
        />
        <button
          className={`contact-form-main-button ${
            error.length !== 0 && "with-error"
          }`}
          onClick={handleFormSubmitClick}
        >
          {loading === true ? (
            <FadeLoader color="white" />
          ) : (
            <>
              SEND <ArrowRight color="#ffffff" />
            </>
          )}
        </button>
        {error !== "" && (
          <span className="contact-form-main-error">{error}</span>
        )}
      </div>
      <div className="contact-form-details">
        <div className="contact-form-details-detail">
          <span className="contact-form-details-label">EMAIL ADDRESS</span>
          <span className="contact-form-details-content">
            sales@navdeep.com / <br />
            khushal@navdeep.com / <br />
            navdeepchem@navdeep.com
          </span>
        </div>
        <div className="contact-form-details-detail">
          <span className="contact-form-details-label">PHONE</span>
          <span className="contact-form-details-content">
            +91-22-6602 3200 
          </span>
        </div>
        <div className="contact-form-details-detail">
          <span className="contact-form-details-label">FAX</span>
          <span className="contact-form-details-content">+91-22-6602 3211</span>
        </div>
        <div className="contact-form-details-detail">
          <span className="contact-form-details-label">HEAD OFFICE</span>
          <span className="contact-form-details-content">
            3rd Floor, Sadhana Rayon House,
            <br />
            Next to Fort House, (Handloom House),
            <br />
            D.N. Road, Fort,
            <br />
            Mumbai 400 001, India.
          </span>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
