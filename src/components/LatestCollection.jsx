import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import Title from "./Title";
import { Link } from "react-router-dom";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products]);

  return (
    <div className="flex flex-col mx-auto w-full  my-20">
      <div className="flex flex-col py-4 text-center items-center justify-center   ">
        <Title title={"Latest Products"} />
        <p className="max-w-250">Lorem ipsum dolor sit amet consectetur provident! Ex iste quisquam commodi! Minus nisi amet mollitia, unde atque quia! Laboriosam molestiae odit hic sed nisi.</p>
      </div>
      <div className=" grid grid-cols-5 gap-4 mt-8w">
        {latestProducts.map((item, idx) => (
          <Link to={`/products/${item._id}`} key={idx}>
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

export default LatestCollection;
