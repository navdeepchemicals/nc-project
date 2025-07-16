import Label from "@/components/label";
import "./style.css";
import { FunctionComponent } from "react";
import { CompanyData } from "@/containers/home-container/history-section/constant";
import About1 from "@/public/images/about-1.png";
import About2 from "@/public/images/about-2.png";
import Image from "next/image";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: "600" });

interface AboutMainSectionProps {}

const AboutMainSection: FunctionComponent<AboutMainSectionProps> = () => {
  return (
    <section className="about-main-section py-12 px-6 md:px-20 bg-gray-50">
      <div className="text-center">
        <Label>ABOUT US</Label>
      </div>
      <div className="about-main-one mt-8 flex flex-col items-center">
        <span className={`about-main-one-title ${poppins.className} text-4xl md:text-5xl text-gray-900 font-bold text-center max-w-3xl`}>
          We build quality product experience
        </span>
        <span className="about-main-one-subtitle text-gray-600 text-base md:text-lg leading-relaxed mt-6 max-w-2xl text-center">
          Navdeep Chemicals Pvt. Ltd is an ISO 9001: 2015, ISO 14001:2015, ISO 45001:2018 certified company in the manufacture of Fine and Speciality Chemicals. like Sulfonic Acids, Textile Finishing Chemicals, Corrosion Inhibitors, Oilfield chemicals, Fatty Acid Derivatives, Biocides, Amphoteric Surfactants, and other speciality chemicals. established in the year 1978. We are Zero Discharge company and Major products are Halal certified.
        </span>
        <div className="about-main-one-stats mt-10 grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl w-full">
          {CompanyData.map((record) => (
            <div key={record.title} className="about-main-one-stats-record text-center">
              <span className="about-main-one-stats-record-count text-blue-600 text-3xl md:text-4xl font-bold">
                {record.count}+
              </span>
              <span className="about-main-one-stats-record-title text-gray-700 text-sm md:text-base">
                {record.title}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* New UI Layout */}
      <div className="about-main-two mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Left: Image */}
        <div className="about-main-two-left-image">
          <Image src={About1} alt="about" width={300} height={200} className="w-full h-full object-cover rounded-lg shadow-md" />
        </div>
        {/* Top Right: Heading and Paragraph */}
        <div className="about-main-two-right flex flex-col justify-center">
          <span className={`about-main-two-left-title ${poppins.className} text-2xl md:text-3xl text-gray-900 mb-4`}>
            40+ years of service in the industry
          </span>
          <p className="about-main-two-left-content text-gray-600 text-base md:text-lg leading-relaxed">
            All the products are developed and commercialized with the help of in house R&D, which is recognized with the department of Science & Technology, Govt. of India. Navdeep has successfully started export of its various products more than a four decade ago. Today it exports all over the  Continents.
          </p>
        </div>
        {/* Bottom Left: Heading and Paragraph */}
        <div className="about-main-three-left mt-6 md:mt-0 flex flex-col justify-center">
          <span className={`about-main-three-title ${poppins.className} text-2xl md:text-3xl text-gray-900 mb-4`}>
            Our mission is to provide the best quality
          </span>
          <p className="about-main-three-paraone text-gray-600 text-base md:text-lg leading-relaxed">
            Navdeep has been awarded several times including Gold Award for best performance in Export during 2009-10, First award during 2008-2009, and honoured twice with certificate of merit for outstanding performance in 2002-2003 and 1989-90 by CHEMEXCIL.  Navdeep is also recipient  of Best Corrosion  laboratory in private sector by ONGC /NACE India. <br /><br />
          </p>
        </div>          
        {/* Bottom Right: Image */}
        <div className="about-main-three-right mt-6 md:mt-0">
          <Image src={About2} alt="about" width={300} height={200} className="w-full h-full object-cover rounded-lg shadow-md" />
        </div>
      </div>
      {/* Mobile Layout */}
      <div className="about-mobile-two mt-8 md:hidden flex flex-col items-center gap-6">
        <Image
          className="about-main-two-left-image w-full max-w-xs rounded-lg shadow-md"
          src={About1}
          alt="about"
          width={300}
          height={200}
        />
        <span className={`about-main-two-left-title ${poppins.className} text-2xl text-gray-900 mb-4`}>
          40+ years of service in the industry
        </span>
        <p className="about-main-two-left-content text-gray-600 text-base leading-relaxed text-center max-w-prose">
          All the products are developed and commercialized with the help of in-house R&D, which is recognized with the department of Science & Technology, Govt. of India. Navdeep has successfully started export of its various products more than a four decade ago. Today it exports all over the Continents.
        </p>
        <span className={`about-main-three-title ${poppins.className} text-2xl text-gray-900 mb-4`}>
          Our mission is to provide the best quality
        </span>
        <Image
          className="w-full max-w-xs rounded-lg shadow-md"
          src={About2}
          alt="about"
          width={300}
          height={200}
        />
        <p className="about-main-three-paraone text-gray-600 text-base leading-relaxed text-center max-w-prose">
            Navdeep has been awarded several times including Gold Award for best performance in Export during 2009-10, First award during 2008-2009, and honoured twice with certificate of merit for outstanding performance in 2002-2003 and 1989-90 by CHEMEXCIL.  Navdeep is also recipient  of Best Corrosion  laboratory in private sector by ONGC /NACE India. <br /><br />
        </p>
      </div>
<hr /><br />
        <div className="about-main-three-paraone text-gray-600 text-base md:text-lg leading-relaxed">
            Navdeep, being a member of Indian Chemical&rsquo;s Manufacturer&rsquo;s Association, is signatory to the Responsible Care Programme. With an eye on the future, Navdeep strives to adhere to its quality policy by constantly endeavouring to give utmost satisfaction to its customers in all spheres of its business activity by achieving the highest standards of quality and service through ethical measures, and by continually upgrading its skills through training and motivation.
          </div>
    </section>
  );
};

export default AboutMainSection;