import ProductContentSection from "@/containers/products-container/content-section";
import ProductWorksSection from "@/containers/products-container/how-it-works-section";
import { FunctionComponent } from "react";

interface ProductsProps {}

const Products: FunctionComponent<ProductsProps> = () => {
  return (
    <main>
      <ProductContentSection />
      <ProductWorksSection />
    </main>
  );
};

export default Products;
