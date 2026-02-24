import React from "react";

const ProductItem = ({ img, name, price }) => {
  return (
    <div className="flex flex-col text-white">
      <div>
        <img src={img} alt="" />
      </div>
      <div className="flex-1 flex-col">
        <p className="">{name}</p>
        <span>${price}/-</span>
      </div>
    </div>
  );
};

export default ProductItem;
