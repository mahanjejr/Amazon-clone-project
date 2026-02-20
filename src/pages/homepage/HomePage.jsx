import React, { useContext, useEffect, useState } from "react";
import "./HomePage.css";
import Header from "../../components/Header";
import ProductsGrid from "./ProductsGrid";
import axios from "axios";
import { LoadCart } from "../../context/LoadCart";

const HomePage = () => {
  const { search } = useContext(LoadCart);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getHomeData = async () => {
      setLoading(true);
      const response = await axios.get(`/api/products?search=${search}`);
      setProducts(response.data);
      setLoading(false);
    };
    // Add debounce (avoid too many API calls)
    const delay = setTimeout(() => {
      getHomeData();
    }, 400);
    return () => clearTimeout(delay);
  }, [search]);

  return (
    <>
      <title>Ecommerce Project</title>

      <Header />

      
      <div className="home-page">
        <ProductsGrid products={products} loading={loading}/>
      </div>
    </>
  );
};

export default HomePage;
