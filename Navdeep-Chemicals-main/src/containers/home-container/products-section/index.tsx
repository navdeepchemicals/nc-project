import Label from "@/components/label";
import "./style.css";
import { FunctionComponent } from "react";
import { ProductCardData } from "./constant";
import ProductCard from "@/components/cards/product-card";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: "600",
});

interface HomeProductsSectionProps {}

const HomeProductsSection: FunctionComponent<HomeProductsSectionProps> = () => {
  return (
    <section className="home-products-section">
      <div className="home-products-body">
        <Label>OUR PRODUCTS</Label>
        <span className={`home-products-header ${poppins.className}`}>
          Our unique products providing solutions of every kind
        </span>
        <span className="home-products-description">
          We provide a comprehensive product line that offers custom
          formulations and specialised compounds to meet diverse needs across
          sectors with advanced materials to eco-friendly solutions, shaping the
          future of chemistry with our unique range of products and expertise.
        </span>
        <div className="home-products-grid">
          {ProductCardData.map((product) => (
            <ProductCard
              key={product.label}
              icon={product.icon}
              hover_icon={product.hover_icon}
              label={product.label}
              description={product.description}
              route={`/products/${product.route}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeProductsSection;
