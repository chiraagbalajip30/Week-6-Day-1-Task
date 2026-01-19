import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductList from "./components/ProductList";
import { products } from "./data/products";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col ">
      <Navbar cart={cart} />

      <ProductList products={products} cart={cart} setCart={setCart} />
    </div>
  );
}

export default App;
