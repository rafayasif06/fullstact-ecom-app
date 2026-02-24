import React from "react";
import LatestCollection from "../components/LatestCollection";
import Hero from "../components/Hero";
import BestSellers from "../components/BestSellers";
import OurPolicy from "../components/OurPolicy";
import CTO from "../components/CTO";

const Home = () => {
  return (
    <section className="flex flex-col mt-10 ">
      <div className="px-8">
        <Hero />
        <LatestCollection />
        < BestSellers/>
        <OurPolicy/>
        <CTO/>
      </div>
    </section>
  );
};

export default Home;
