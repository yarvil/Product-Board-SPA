import React from "react";
import { useSelector } from "react-redux";
import { selectorFavorites, selectorCart } from "@store/selectors";
import "./Header.scss";
import { NavLink } from "react-router";
import IconCart from "./icons/cart.svg?react";
import IconFavorites from "./icons/star.svg?react";

function Header() {
  const cart = useSelector(selectorCart);
  const favorites = useSelector(selectorFavorites);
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

export default Header;
