import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home"
import About from "../pages/About"
import Cart from "../pages/Cart"
import Collection from "../pages/Collection"
import Contact from "../pages/Contact"
import ProductsDetails from "../components/ProductsDetails"
const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/collection" element={<Collection/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/products/:id" element={ProductsDetails} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
