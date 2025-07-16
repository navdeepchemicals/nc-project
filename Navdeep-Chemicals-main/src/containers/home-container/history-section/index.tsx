import Label from "@/components/label";
import "./style.css";
import { FunctionComponent } from "react";
import Link from "next/link";
import SeeMoreIcon from "@/components/icons/see_more_icon";
import { CompanyData } from "./constant";
import { Poppins } from "next/font/google";
import Image from "next/image";
import histimg from "@/public/images/our.png";

const poppins = Poppins({ subsets: ["latin"], weight: "600" });

interface HomeHistorySectionProps {}

const HomeHistorySection: FunctionComponent<HomeHistorySectionProps> = () => {
  return (
    <section className="home-history-section">
      <div className="home-history-body">
        <div className="home-history-body-top">
          <div className="home-history-body-top-one">
            <div>
              <Label>OUR HISTORY</Label>
            </div>
            <span
              className={`home-history-body-top-one-title ${poppins.className}`}
            >
              Company history, <br /> present and <br />
              the future
            </span>
          </div>
          <div className="home-history-body-top-two">
            <span className="home-history-body-top-two-title">
              We started from 1978
            </span>
            <span className="home-history-body-top-two-content">
              Navdeep Chemicals Pvt. Ltd is an ISO 9001: 2015, ISO 14001:2015,
              ISO 45001:2018 certified company in the manufacture of Fine and
              Speciality Chemicals.
            </span>
            <Link className="home-history-body-top-two-readmore" href="/about">
              <span className="home-history-body-top-two-readmore-text">
                SEE MORE
              </span>
              <SeeMoreIcon className="home-history-body-arrow-icon" />
            </Link>
          </div>
          <div className="home-history-body-top-three">
            <div className="home-history-body-top-three-image">
              <Image
                  src={histimg}
                  alt="Mission Image"
                  fill
                  style={{ objectFit: "cover" }}
                />
            </div>
            <div className="home-history-body-top-three-label">
              <span className="home-history-body-top-three-label-span">
                Our goal is to make the future work easier.
              </span>
              <Link className="home-history-body-top-three-label-div" href="">
                <SeeMoreIcon className="home-history-body-top-three-label-div-icon" />
              </Link>
            </div>
          </div>
        </div>
        <div className="home-history-body-bottom">
          <div className="home-history-body-bottom-one">
            <span className="home-history-body-bottom-one-title">
              Our mission is to provide quality
            </span>
            <p className="home-history-body-bottom-one-content">
              Navdeep has been awarded the merit certificate for excellence in
              Export twice by CHEMEXCIL.
            </p>
            <Link className="home-history-body-bottom-one-readmore" href="">
              <span className="home-history-body-bottom-one-readmore-text">
                SEE MORE
              </span>
              <SeeMoreIcon className="home-history-body-arrow-icon" />
            </Link>
          </div>
          <div className="home-history-body-bottom-two">
            {CompanyData.map((record) => (
              <div
                key={record.title}
                className="home-history-body-bottom-two-record"
              >
                <span className="home-history-body-bottom-two-record-count">
                  {record.count}+
                </span>
                <span className="home-history-body-bottom-two-record-title">
                  {record.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHistorySection;
