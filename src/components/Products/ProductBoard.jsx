import React from "react";
import ProductCard from "./ProductCard";
import "./Products.scss";
import PropTypes from "prop-types";

function ProductBoard(props) {
  const { products, onOpenModal, onToggleFavorites, favorites } = props;

  return (
    <div className="product__board container">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onOpenModal={onOpenModal}
          favorites={favorites}
          onToggleFavorites={onToggleFavorites}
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
