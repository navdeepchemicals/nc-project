"use client";

import Link from "next/link";
import "./style.css";
import { FunctionComponent, ReactElement, useRef, useState } from "react";
import SeeMoreIcon from "@/components/icons/see_more_icon";
import Image, { ImageProps, StaticImageData } from "next/image";

interface ProductCardProps {
  icon: StaticImageData;
  hover_icon: StaticImageData;
  label: string;
  description: string;
  route: string;
}

const ProductCard: FunctionComponent<ProductCardProps> = ({
  icon,
  hover_icon,
  label,
  description,
  route,
}) => {
  const [display_icon, setDisplayIcon] = useState<StaticImageData>(icon);

  return (
    <div
      className="product-card"
      onMouseEnter={() => setDisplayIcon(hover_icon)}
      onMouseLeave={() => setDisplayIcon(icon)}
    >
      <div className="product-card-section">
        <Image
          className="product-card-icon"
          src={display_icon}
          alt=""
          width={60}
          height={60}
        />
        <span className="product-card-label">{label}</span>
      </div>
      <div className="product-card-section">
        <span className="product-card-description">{description}</span>
        <Link className="product-card-more" href={route}>
          <span className="product-card-more-text">
            SEE MORE <SeeMoreIcon className="product-card-more-icon" />
          </span>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
