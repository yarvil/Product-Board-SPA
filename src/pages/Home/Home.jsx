import React from "react";
import ProductBoard from "../../components/Products/ProductBoard";
import PropTypes from "prop-types";

function Home(props) {
  const { products, onOpenModal, favorites, onToggleFavorites } = props;
  return (
    <ProductBoard
      products={products}
      onOpenModal={onOpenModal}
      favorites={favorites}
      onToggleFavorites={onToggleFavorites}
    />
  );
}

Home.propTypes = {
  products: PropTypes.array,
  onOpenModal: PropTypes.func,
  favorites: PropTypes.array,
  onToggleFavorites: PropTypes.func,
};

export default Home;
