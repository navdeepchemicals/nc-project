import HomeHeroSection from "@/containers/home-container/hero-section";
import HomeHistorySection from "@/containers/home-container/history-section";
import HomeMissionSection from "@/containers/home-container/mission-section";
import HomeProductsSection from "@/containers/home-container/products-section";
import React from "react";

interface HomeProps {}

const Home: React.FunctionComponent<HomeProps> = () => {
  return (
    <main>
      <HomeHeroSection />
      <HomeProductsSection />
      <HomeMissionSection />
      <HomeHistorySection />
    </main>
  );
};

export default Home;
