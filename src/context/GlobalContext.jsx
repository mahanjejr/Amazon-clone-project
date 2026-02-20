import React, { useEffect, useState } from "react";
import { LoadCart } from "./LoadCart";
import axios from "axios";

const GlobalContext = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const loadCart = async () => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <>
      <LoadCart.Provider value={{ cart, loadCart, search, setSearch }}>
        {children}
      </LoadCart.Provider>
    </>
  );
};

export default GlobalContext;
