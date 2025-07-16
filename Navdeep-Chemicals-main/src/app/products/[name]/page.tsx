import ProductDetailsHeroSection from "@/containers/product-details-container/hero-section";
import ProductDetailsQuestionSection from "@/containers/product-details-container/question-section";
import ProductDetailsSubProductsSection from "@/containers/product-details-container/sub-products-section";
import { FunctionComponent } from "react";

interface ProductDetailsProps {}

const ProductDetails: FunctionComponent<ProductDetailsProps> = () => {
  return (
    <main>
      <ProductDetailsHeroSection />
      <ProductDetailsSubProductsSection />
      <ProductDetailsQuestionSection />
    </main>
  );
};

export default ProductDetails;
