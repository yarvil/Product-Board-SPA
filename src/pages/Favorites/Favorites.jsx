import React from "react";
import ProductBoard from "../../components/Products/ProductBoard";
import PropTypes from "prop-types";

function Favorites(props) {
  const { favorites, onOpenModal, onToggleFavorites } = props;

  return (
    <ProductBoard
      products={favorites}
      onOpenModal={onOpenModal}
      favorites={favorites}
      onToggleFavorites={onToggleFavorites}
    />
  );
}

Favorites.propTypes = {
  favorites: PropTypes.array,
  onOpenModal: PropTypes.func,
  onToggleFavorites: PropTypes.func,
};

export default Favorites;
