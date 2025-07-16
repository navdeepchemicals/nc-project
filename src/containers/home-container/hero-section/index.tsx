"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import CarousalImage1 from "@/public/images/carousal-image.png";
import CarousalImage2 from "@/public/images/carousal-2.jpg";
import CarousalImage3 from "@/public/images/carousal-3.jpg";

interface HomeHeroSectionProps {}

const HomeHeroSection: React.FC<HomeHeroSectionProps> = () => {
  const CustomPrevArrow = (props: {
    className: any;
    style: any;
    onClick: any;
  }) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "block",
          top: "50%",
          left: "10px",
          zIndex: 999,
        }}
        onClick={onClick}
      ></div>
    );
  };

  const CustomNextArrow = (props: {
    className: any;
    style: any;
    onClick: any;
  }) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "block",
          right: "10px",
          top: "50%",
          zIndex: 1,
        }}
        onClick={onClick}
      ></div>
    );
  };

  const settings = {
    dots: false,
    prevArrow: (
      <CustomPrevArrow
        className={undefined}
        style={undefined}
        onClick={undefined}
      />
    ),
    nextArrow: (
      <CustomNextArrow
        className={undefined}
        style={undefined}
        onClick={undefined}
      />
    ),
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: "linear",
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
    ],
  };

  return (
    <section className="home-hero-section">
      <Slider {...settings}>
        <div >
          <Image
            className="hero-section-carousal-image"
            src={CarousalImage1}
            alt="carousel-image-1"
            width={1400}
            height={600}
            style={{ width: "100%" }}
          />
        </div>
        <div >
          <Image
            className="hero-section-carousal-image"
            src={CarousalImage2}
            alt="carousel-image-1"
            width={1400}
            height={600}
            style={{ width: "100%"}}
          />
        </div>
      </Slider>
    </section>
  );
};

export default HomeHeroSection;
