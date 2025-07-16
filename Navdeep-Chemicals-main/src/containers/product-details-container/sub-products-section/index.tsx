"use client";

import "./style.css";
import {
  ProductCardData,
  ProductType,
} from "@/containers/home-container/products-section/constant";
import { useParams } from "next/navigation";
import { FunctionComponent, useEffect, useState } from "react";

interface ProductDetailsSubProductsSectionProps {}

const ProductDetailsSubProductsSection: FunctionComponent<
  ProductDetailsSubProductsSectionProps
> = () => {
  const product_name: string = useParams().name.toString();
  const [product, setProduct] = useState<ProductType | undefined>();
  const [selected_product, setSelectedProduct] = useState<number>(0);

  function scrollToTop() {
    if (window.innerWidth > 768) {
      const element = document.getElementById("product-section");
      if (element) {
        const currentScroll = element.scrollTop;
        element.scrollTop = currentScroll - 200;
        window.scrollTo({ top: element.scrollTop, behavior: "smooth" });
        // element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  useEffect(() => {
    setProduct(ProductCardData.find((data) => data.route === product_name));
  }, [product_name]);

  return (
    <section
      id="product-section"
      className="product-details-sub-products-section"
    >
      <div className="product-details-sub-products-left">
        <span className="product-details-sub-products-left-label">
          PRODUCTS
        </span>
        <div className="product-details-sub-products-left-list">
          {product?.product_name.map((name, index) => (
            <button
              className={`product-details-sub-products-left-product ${
                index === selected_product && "selected"
              }`}
              key={name}
              onClick={() => {
                setSelectedProduct(index);
                scrollToTop();
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="product-details-sub-products-right">
        <span className="product-details-sub-products-right-title">
          {product?.product_name[selected_product]}
        </span>
        <span className="product-details-sub-products-right-content">
          {product?.product_content[selected_product]}
        </span>
      </div>
    </section>
  );
};

export default ProductDetailsSubProductsSection;
