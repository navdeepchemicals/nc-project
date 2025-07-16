"use client";

import "./style.css";
import Label from "@/components/label";
import {
  ProductCardData,
  ProductType,
} from "@/containers/home-container/products-section/constant";
import { useParams } from "next/navigation";
import { FunctionComponent, useEffect, useState } from "react";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: "600" });

interface ProductDetailsHeroSectionProps {}

const ProductDetailsHeroSection: FunctionComponent<
  ProductDetailsHeroSectionProps
> = () => {
  const product_name: string = useParams().name.toString();
  const [product, setProduct] = useState<ProductType | undefined>();

  useEffect(() => {
    setProduct(ProductCardData.find((data) => data.route === product_name));
  }, [product_name]);

  return (
    <section className="product-details-hero-section">
      <div className="product-detail-hero-label">
        <Label>OUR PRODUCTS /{product?.label}</Label>
      </div>
      <span className={`product-details-hero-header ${poppins.className}`}>
        {product?.label}
      </span>
      <span className="product-details-hero-content">
        {product?.description}
      </span>
    </section>
  );
};

export default ProductDetailsHeroSection;
