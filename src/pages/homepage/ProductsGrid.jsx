import React from "react";
import Product from "./Product";
import { LoadCart } from "../../context/LoadCart";

const ProductsGrid = ({ products, loading }) => {
  return (
    <>
      {!loading && products.length === 0 && (
        <div className="not-found-product">No products found!</div>
      )}
      <div className="products-grid">
        {products.map((product) => {
          return <Product key={product.id} product={product} />;
        })}
      </div>
    </>
  );
};

export default ProductsGrid;
