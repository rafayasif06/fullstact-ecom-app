import React from "react";
import { BiSearch } from "react-icons/bi";

const CTO = () => {
  return (
    <div className="flex flex-col items-center gap-y-8 justify-center mt-40">
      <div className=" text-center space-y-4">
        <h3 className="text-3xl">Subscribe now & get 20% off</h3>
        <p className="text-base max-w-200 ">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur
          odit voluptatem natus at ratione hic id quis ut. Nesciunt,
          repudiandae!
        </p>
      </div>

      <div className="flex items-center justify-center border ">
        <input
          placeholder="Enter you Email..."
          className=" focus:outline-none w-100  px-8"
          type="search"
        />
        <button className=" cursor-pointer  hover:bg-black hover:text-white text-black  bg-white p-4 transition-colors  duration-300 font-semibold">
          <span className=" text-xl">Subscribe</span>
        </button>
      </div>
    </div>
  );
};

export default CTO;
