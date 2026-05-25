import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    setCart([...cart, shoe]);
  };

  return (
    <Routes>
      <Route path="/" element={<Home addToCart={addToCart} />} />
      <Route
        path="/product/:id"
        element={<ProductDetails addToCart={addToCart} />}
      />
    </Routes>
  );
}

export default App;