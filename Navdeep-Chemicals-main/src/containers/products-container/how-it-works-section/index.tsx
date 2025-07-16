import "./style.css";
import Label from "@/components/label";
import { FunctionComponent } from "react";
import { HowItWorksData } from "./constant";
import WorkCard from "@/components/cards/work-card";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: "600" });

interface ProductWorksSectionProps {}

const ProductWorksSection: FunctionComponent<ProductWorksSectionProps> = () => {
  return (
    <section className="product-works-section">
      <div>
        <Label>HOW IT WORKS</Label>
      </div>
      <span className={`product-works-header ${poppins.className}`}>
        Our process is simpler,
        Know how we work.
      </span>
      <div className="products-works-body">
        {HowItWorksData.map((work, index) => (
          <WorkCard
            key={index}
            index={index}
            title={work.title}
            body={work.body}
            image={work.image}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductWorksSection;
