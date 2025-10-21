import React from "react";
import Button from "../Button/Button";
import PropTypes from "prop-types";

function ProductCard(props) {
  const { product, onOpenModal, favorites = [], onToggleFavorites } = props;
  const isFavorite = favorites.some((fav) => fav.id === product.id);
  return (
    <div className="product__card">
      <Button
        className="product__card-fav"
        type="button"
        onClick={() => onToggleFavorites(product)}
      >
        {isFavorite ? (
          <img src="/images/icons/star-fill.svg" alt="Favorite" />
        ) : (
          <img src="/images/icons/star.svg" alt="Favorite" />
        )}
      </Button>
      <img
        src={product.image}
        alt={product.name}
        className="product__card-image"
      />
      <div className="product__card-desc">
        <div className="product__card-info">
          <h3 className="product__card-title">{product.name}</h3>
          <p className="product__card-color">Color: {product.color}</p>
        </div>
        <p className="product__card-price">{product.price} </p>
      </div>

      <div className="product__card-footer">
        <Button
          className="product__card-btn btn--purple"
          type="button"
          onClick={() => onOpenModal(product)}
        >
          Add to cart
        </Button>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.object,
  onOpenModal: PropTypes.func,
  favorites: PropTypes.array,
  onToggleFavorites: PropTypes.func,
};

export default ProductCard;
