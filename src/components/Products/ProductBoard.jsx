import React from "react";
import ProductCard from "./ProductCard";
import "./Products.scss";
import PropTypes from "prop-types";

function ProductBoard({ products }) {
  return (
    <div className="product__board">
      {products.map((product) => (
        <ProductCard
          className="product"
          key={product.id}
          product={product}
          btnText="Add to card"
        />
      ))}
    </div>
  );
}

ProductBoard.propTypes = {
  products: PropTypes.array,
};

export default ProductBoard;
