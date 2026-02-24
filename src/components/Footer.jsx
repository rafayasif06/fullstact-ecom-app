import React from "react";
import { IoShirtSharp } from "react-icons/io5";

const Footer = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-30">
      <div className="grid grid-cols-3 mx-8 py-4">
        <div className="">
          <div className=" gap-x-3 items-center flex ">
            <span className="text-2xl">
              <IoShirtSharp />
            </span>
            <h1 className=" text-3xl ">STORE</h1>
          </div>
          <p className="mt-4 pr-8 text-sm">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium
            nulla neque aliquam eligendi, praesentium id obcaecati cum odio
            commodi hic.
          </p>
        </div>
        <div className=" justify-self-center">
          <span className="text-2xl">Company</span>
          <ul className="flex flex-col mt-2 gap-y-0.5">
            <span> Home</span>
            <span>About us</span>
            <span>Delivery</span>
            <span>Privacy Policy</span>
          </ul>
        </div>
        <div className=" justify-self-center">
          <span className="text-2xl">Get In Touch</span>

          <ul className="flex flex-col mt-2 gap-y-0.5">
            <span>+1-213-313-1345</span>
            <span>contact@forever.com</span>
          </ul>
        </div>
      </div>
      <hr className="w-full" />
      <p className="text-sm pt-2">
        Copyright 2024@ forever.com - All Right Reserved
      </p>
    </div>
  );
};

export default Footer;
