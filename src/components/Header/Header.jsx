import React from "react";
import "./Header.scss";
import Button from "../Button/Button";
import PropTypes from "prop-types";

function Header(props) {
  const { favorites, cart } = props;

  return (
    <header className="header">
      <div className="header__container container">
        <a href="./index.html">
          <img
            className="header__logotype"
            src="/images/logo/Logo.svg"
            alt="Logo"
          />
        </a>

        <div className="header__actions">
          <Button type="button" className="btn header__btn">
            {favorites.length > 0 && (
              <span className="header__badge">{favorites.length}</span>
            )}
            <img src="/images/icons/star.svg" alt="Favorite" />
          </Button>
          <Button type="button" className="btn header__btn">
            {cart.length > 0 && (
              <span className="header__badge">{cart.length}</span>
            )}

            <img src="/images/icons/cart.svg" alt="Cart" />
          </Button>
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {
  favorites: PropTypes.array,
  cart: PropTypes.array,
};

export default Header;
