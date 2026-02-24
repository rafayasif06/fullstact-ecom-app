import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import Title from "./Title";
import { Link } from "react-router-dom";

const BestSellers = () => {
  const { products } = useContext(ShopContext);
  const [bestSellers, setBestSellers] = useState([]);

  useEffect(() => {
    const bestSellers = products.filter((item) => item.bestseller);
    setBestSellers(bestSellers.slice(0, 5));
    console.log(bestSellers);
  }, [products]);

  return (
    <div className="flex flex-col mx-auto w-full  my-20">
      <div className="flex flex-col py-4 text-center items-center justify-center   ">
        <Title title={"Best Sellers"} />
        <p className="max-w-250">
          Lorem ipsum dolor sit amet consectetur provident! Ex iste quisquam
          commodi! Minus nisi amet mollitia, unde atque quia! Laboriosam
          molestiae odit hic sed nisi.
        </p>
      </div>
      <div className=" grid grid-cols-5 gap-4 mt-8">
        {bestSellers.map((item) => (
          <Link to={`/products/${item._id}`} key={item._id}>
            <ProductItem
              img={item.image[0]}
              name={item.name}
              price={item.price}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BestSellers;
