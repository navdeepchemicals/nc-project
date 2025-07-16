"use client";

import "./style.css";
import { FunctionComponent, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import CompanyLogo from "@/public/images/company_logo.png";
import CallIcon from "@/components/icons/call_icon";
import { NavbarButtons } from "./constant";
import MenuIcon from "../icons/menu_icon";
import CallFilledIcon from "../icons/call_filled_icon";

interface HeaderProps {}

const Header: FunctionComponent<HeaderProps> = () => {
  const pathname = `/${usePathname().split("/").at(1)}`;
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className={`header ${open && "disabled"}`}>
      <div className="header-left">
        <Image
          src={CompanyLogo}
          alt="company_logo"
          width={160}
          height={36}
          priority
        />
        <nav className="header-left-navbar">
          {NavbarButtons.map((nav) => (
            <Link
              key={nav.value}
              className={`header-left-navbar-item ${
                nav.href === pathname && "selected"
              }`}
              href={nav.href}
            >
              {nav.value}
            </Link>
          ))}
        </nav>
      </div>
      <div className="header-right">
        <button className="header-right-button">
          <div className="header-right-button-icon">
            <CallIcon />
          </div>
          <div className="header-right-btn-div">
            <span className="header-right-button-call"> Contact us:</span>
            <span className="header-right-button-numbers">
              +91-22-6602 3200
            </span>
          </div>
        </button>
        <div className="header-right-icons">
          <button className="header-right-icon-button call">
            <CallFilledIcon />
          </button>
          <button
            className={`header-right-icon-button ${
              open ? "menu-index" : "menu"
            }`}
            onClick={() => setOpen(!open)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      <div className={`header-mobile ${!open && "none"}`}>
        <Link
          className="header-mobile-link"
          onClick={() => setOpen(false)}
          href="/"
        >
          HOME
        </Link>
        <hr className="header-mobile-divider" />
        <Link
          className="header-mobile-link"
          onClick={() => setOpen(false)}
          href="/products"
        >
          PRODUCTS
        </Link>
        <hr className="header-mobile-divider" />
        <Link
          className="header-mobile-link"
          onClick={() => setOpen(false)}
          href="/contact"
        >
          CONTACT US
        </Link>
        <hr className="header-mobile-divider" />
        <Link
          className="header-mobile-link"
          onClick={() => setOpen(false)}
          href="/about"
        >
          ABOUT US
        </Link>
      </div>
      {open && (
        <div className="header-disabled" onClick={() => setOpen(false)}></div>
      )}
    </header>
  );
};

export default Header;
