import React from "react";
import "./Header.scss";
import PropTypes from "prop-types";
import { NavLink } from "react-router";
import IconCart from "../../../public/images/icons/cart.svg?react";
import IconFavorites from "../../../public/images/icons/star.svg?react";

function Header(props) {
  const { favorites, cart } = props;
  const totalCountCart = cart.reduce((sum, item) => sum + item.count, 0);

  return (
    <header className="header">
      <div className="header__container container">
        <div className="header__left">
          <a href="/">
            <img
              className="header__logotype"
              src="/images/logo/Logo.svg"
              alt="Logo"
            />
          </a>
          <nav className="header__navigation">
            <NavLink className="header__nav-link" to="/">
              Home
            </NavLink>
          </nav>
        </div>

        <div className="header__actions">
          <NavLink to="/favorites" className="btn header__btn">
            {favorites.length > 0 && (
              <span className="header__badge">{favorites.length}</span>
            )}
            <IconFavorites />
          </NavLink>
          <NavLink to="/cart" className="btn header__btn">
            {cart.length > 0 && (
              <span className="header__badge">{totalCountCart}</span>
            )}
            <IconCart />
          </NavLink>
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
