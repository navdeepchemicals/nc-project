"use client";

import "./style.css";
import { FunctionComponent } from "react";
import Image from "next/image";

import CompanyLogo from "@/public/images/company_logo.png";
import { SocialMediaLinks } from "./constant";
import Link from "next/link";
import MessageIcon from "../icons/message_icon";
import ArrowRight from "../icons/arrow_right";

interface FooterProps {}

const Footer: FunctionComponent<FooterProps> = () => {
  const isBrowser = () => typeof window !== "undefined";

  function scrollToTop() {
    if (!isBrowser()) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-main-one">
          <Image src={CompanyLogo} alt="company_logo" width={182} height={40} />
          <span className="footer-main-label one">JOIN US ON</span>
          <div className="footer-main-one-social">
            {SocialMediaLinks.map((link) => (
              <Link
                key={link.title}
                className="footer-main-one-social-icon"
                href={link.href}
                target="_blank"
              >
                {link.icon}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-main-two">
          <span className="footer-main-label">QUICK LINKS</span>
          <Link className="footer-main-two-link" href="/products">
            Our Products
          </Link>
          <Link className="footer-main-two-link" href="/about">
            About Us
          </Link>
          <Link className="footer-main-two-link" href="/contact">
            Contact Us
          </Link>
        </div>
        <div className="footer-main-three">
          <span className="footer-main-label">NEWSLETTER</span>
          <p className="footer-main-three-content">
            Subscribe to our newsletter to get your weekly dose of news,
            updates, tips and special discount offers.
          </p>
        </div>
        <div className="footer-main-four">
          <div className="footer-main-four-section">
            <div className="footer-main-four-section-input">
              <MessageIcon />
              <input
                className="footer-main-four-section-input-field"
                id="sub-email"
                type="text"
                autoComplete="false"
                placeholder="Enter your email address"
              />
            </div>
            <button className="footer-main-four-section-button">
              SUBSCRIBE
            </button>
          </div>
          <button className="footer-main-four-button" onClick={scrollToTop}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="footer-mobile">
        <Image src={CompanyLogo} alt="company_logo" width={182} height={40} />
        <div className="footer-main-three">
          <span className="footer-main-label">NEWSLETTER</span>
          <p className="footer-main-three-content">
            Subscribe to our newsletter to get your weekly dose of news,
            updates, tips and special discount offers.
          </p>
        </div>
        <div className="footer-main-four-section">
          <div className="footer-main-four-section-input">
            <MessageIcon />
            <input
              className="footer-main-four-section-input-field"
              id="mobile-sub-email"
              type="text"
              autoComplete="false"
              placeholder="Enter your email address"
            />
          </div>
          <button className="footer-main-four-section-button">SUBSCRIBE</button>
        </div>
        <div className="footer-main-two">
          <span className="footer-main-label">QUICK LINKS</span>
          <div className="footer-main-two-links">
            <Link className="footer-main-two-link" href="/products">
              Our Products
            </Link>
            <span>|</span>
            <Link className="footer-main-two-link" href="/about">
              About Us
            </Link>
            <span>|</span>
            <Link className="footer-main-two-link" href="/contact">
              Contact Us
            </Link>
          </div>
        </div>
        <div className="footer-mobile-one">
          <span className="footer-main-label one">JOIN US ON</span>
          <div className="footer-main-one-social">
            {SocialMediaLinks.map((link) => (
              <Link
                key={link.title}
                className="footer-main-one-social-icon"
                href={link.href}
                target="_blank"
              >
                {link.icon}
              </Link>
            ))}
            <button className="footer-main-four-button" onClick={scrollToTop}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <hr className="footer-divider" />
      <span className="footer-copyright">
        © Copyright 2024 Navdeep Chemicals Private Limited, All Rights Reserved.
      </span>
    </footer>
  );
};

export default Footer;
