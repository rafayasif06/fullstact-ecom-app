import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <>
      {/* Hero */}
      <div className="flex w-full border h-full border-white">
        {/* Left */}
        <ul className="flex flex-col w-1/2  items-center self-center   justify-evenly h-1/2">
          <div className="flex items-center justify-center text-2xl gap-2">
            <h2>New Stock</h2>
            <div className="w-10 bg-white h-0.5" />
          </div>
          <div className="">
            <h1 className="text-5xl">OUR BEST SELLER</h1>
          </div>
          <div className="flex items-center justify-center text-2xl gap-2">
            <div className="w-12 bg-white h-px" />

            <h2 className="">Winter Collection</h2>
          </div>
        </ul>
        {/* Right */}
        <div className="w-1/2">
          <img
            className="w-full h-auto object-cover"
            src={assets.hero_img}
            alt=""
          />
        </div>
      </div>
    </>
  );
};

export default Hero;
