import React from "react";
import ProductCard from "./ProductCard";
import "./Products.scss";
import PropTypes from "prop-types";

function ProductBoard(props) {
  const { products, onOpenModal, onToggleFavorites, favorites } = props;

  return (
    <div className="product__board">
      {products.map((product) => (
        <ProductCard
          className="product"
          key={product.id}
          product={product}
          onOpenModal={onOpenModal}
          favorites={favorites}
          onToggleFavorites={onToggleFavorites}
          btnText="Add to card"
        />
      ))}
    </div>
  );
}

ProductBoard.propTypes = {
  products: PropTypes.array,
  onOpenModal: PropTypes.func,
  onToggleFavorites: PropTypes.func,
  favorites: PropTypes.array,
};

export default ProductBoard;
