import Label from "@/components/label";
import "./style.css";
import { FunctionComponent } from "react";
import { ProductCardData } from "@/containers/home-container/products-section/constant";
import ProductCard from "@/components/cards/product-card";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: "600",
});

interface ProductsContentSectionProps {}

const ProductContentSection: FunctionComponent<
  ProductsContentSectionProps
> = ({}) => {
  return (
    <section className="products-content-section">
      <div>
        <Label>OUR PRODUCTS</Label>
      </div>
      <span className={`products-content-header ${poppins.className}`}>
        We provide custom services for clients
      </span>
      <p className="products-content-body">
        We provide our clients with custom chemical products that involve a
        sophisticated process which combines scientific expertise, technological
        innovation, and tailored solutions that meet specific requirements.
      </p>
      <div className="products-content-grid">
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
    </section>
  );
};

export default ProductContentSection;
