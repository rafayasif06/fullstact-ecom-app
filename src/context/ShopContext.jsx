import React, { createContext, useState } from "react";
import { products } from "../assets/assets";

export const ShopContext = createContext();
const ShopContextProvider = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  const value = {
    products,
    isOpen,
    setIsOpen,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
