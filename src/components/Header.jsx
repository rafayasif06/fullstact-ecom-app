import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import {
  IoPersonCircleSharp,
  IoSearchSharp,
  IoShirtSharp,
} from "react-icons/io5";

const navLink = [
  {
    link: "HOME",
    to: "/",
  },
  {
    link: "COLLECTION",
    to: "/collection",
  },
  {
    link: "ABOUT",
    to: "/about",
  },
  {
    link: "CONTACT",
    to: "/contact",
  },
];

const Header = () => {
  const [currentLink, setCurrentLink] = useState("/");
  return (
    <header className="flex items-center justify-between  border-b py-4 ">
      <Link to={"/"} className=" gap-x-3  flex items-center justify-center">
        <span className="text-2xl">
          <IoShirtSharp />
        </span>
        <h1 className=" text-3xl ">STORE</h1>
      </Link>
      <nav className=" flex items-center gap-x-3 ">
        {navLink.map((link, idx) => (
          <NavLink
            onClick={() => setCurrentLink(link.to)}
            className=" group hover:text-gray-500 p-2 cursor-pointer transition-colors duration-300"
            to={link.to}
            key={idx}
          >
            <span
              className={`text-base font-medium ${currentLink === link.to ? "animate-pulse " : ""}`}
            >
              {link.link}
            </span>
            <hr
              className={` rounded-full   transition-all duration-500 ${currentLink === link.to ? "w-full animate-pulse " : "w-1 "}  `}
            />
          </NavLink>
        ))}
      </nav>
      {/* Action Buttons */}
      <ul className="flex items-center text-2xl ">
        <button className=" cursor-pointer hover:text-gray-500 transition-colors duration-300 p-2">
          <span>
            <IoSearchSharp />
          </span>
        </button>
        <button className=" cursor-pointer hover:text-gray-500 transition-colors duration-300 p-2">
          <span>
            <IoPersonCircleSharp />
          </span>
        </button>
        <button className=" cursor-pointer hover:text-gray-500 transition-colors duration-300 p-2">
          <span>
            <FaCartShopping />
          </span>
        </button>
      </ul>
    </header>
  );
};

export default Header;
