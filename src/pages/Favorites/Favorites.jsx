import React from "react";
import ProductBoard from "components/Products/ProductBoard";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { selectorFavorites } from "@store/selectors";

function Favorites() {
  const favorites = useSelector(selectorFavorites);
  return <ProductBoard products={favorites} favorites={favorites} />;
}

Favorites.propTypes = {
  favorites: PropTypes.array,
};

export default Favorites;
