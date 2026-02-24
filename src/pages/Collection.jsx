import React, { use, useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import { Link } from "react-router-dom";

const categories = [
  { category: "Men" },
  { category: "Women" },
  { category: "Kids" },
];
const subcategories = [
  { subcategory: "Topwear" },
  { subcategory: "Bottomwear" },
  { subcategory: "Winterwear" },
];

const Collection = () => {
  const [category, setCategory] = useState([]);
  const [subcategory, setSubcategory] = useState([]);

  const { products } = useContext(ShopContext);
  const [collection, setCollection] = useState([]);

  const toggleCategories = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else setCategory((prev) => [...prev, e.target.value]);
  };
  const toggleSubcategories = (e) => {
    if (subcategory.includes(e.target.value)) {
      setSubcategory((prev) => prev.filter((item) => item !== e.target.value));
    } else setSubcategory((prev) => [...prev, e.target.value]);
  };

  const applyFilter = () => {
    let productCopy = products.slice();
    if (category.length > 0) {
      productCopy = productCopy.filter((item) =>
        category.includes(item.category),
      );
    }
    if (subcategory.length > 0) {
      productCopy = productCopy.filter((item) =>
        subcategory.includes(item.subCategory),
      );
    }
    setCollection(productCopy);
  };

  useEffect(() => {
    applyFilter();
  }, [category, subcategory]);

  useEffect(() => {
    setCollection(products.slice(0, 20));
  }, [products]);

  return (
    <div>
      <div className="flex my-6">
        {/* LEFT---------------- */}
        {/* Filter */}
        <div className="  w-1/5 py-4">
          <span className="px-3 text-3xl">FILTERS</span>
          {/* Categories */}
          <div className="mt-6 border p-3 rounded border-white/40">
            <span className="text-xl">CATEGORIES</span>
            <ul className="flex flex-col justify-center items-start gap-y-2 mt-3">
              {categories.map((item) => (
                <li
                  key={item.category}
                  className=" flex items-center justify-center gap-x-3 "
                >
                  <input
                    value={item.category}
                    onChange={toggleCategories}
                    type="checkbox"
                    className={"w-4 h-4 "}
                  />

                  <p>{item.category}</p>
                </li>
              ))}
            </ul>
          </div>
          {/* Subategories */}
          <div className="mt-6 border p-3 rounded border-white/40">
            <span className="text-xl">SUBCATEGORIES</span>
            <ul className="flex flex-col justify-center items-start gap-y-2 mt-3">
              {subcategories.map((item) => (
                <li
                  key={item.subcategory}
                  className=" flex items-center justify-center gap-x-3 "
                >
                  <input
                    value={item.subcategory}
                    onChange={toggleSubcategories}
                    type="checkbox"
                    className={"w-4 h-4 "}
                  />

                  <p>{item.subcategory}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right---------------- */}
        <div className="flex flex-col w-full px-5">
          {/* sorting & tilte*/}
          <div className=" flex items-center justify-between w-full   ">
            <Title title={"ALL COMPONENTS"} />
            <div className="">
              <select
                className="border p-2  cursor-pointer"
                name="sort"
                id="sorting"
              >
                <option className="bg-black" value="relavent">
                  Relavent
                </option>
                <option className="bg-black" value="low-high">
                  Low to High
                </option>
                <option className="bg-black" value="high-low">
                  High to Low
                </option>
              </select>
            </div>
          </div>
          {/* Collections */}
          <div className="grid grid-cols-4 gap-5 mt-4">
            {collection.map((item) => (
              <Link key={item._id}>
                <ProductItem
                  img={item.image[0]}
                  name={item.name}
                  price={item.price}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
