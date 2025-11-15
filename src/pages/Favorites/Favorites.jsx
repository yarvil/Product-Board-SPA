import React from "react";
import ProductBoard from "components/Products/ProductBoard";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { selectorFavorites } from "@store/selectors";
import { ViewProvider } from "context/ViewContext";
import ViewToggle from "components/Button/ViewToggle";

function Favorites() {
  const favorites = useSelector(selectorFavorites);
  return (
    <ViewProvider>
      <ViewToggle />
      <ProductBoard products={favorites} favorites={favorites} />
    </ViewProvider>
  );
}

Favorites.propTypes = {
  favorites: PropTypes.array,
};

export default Favorites;
