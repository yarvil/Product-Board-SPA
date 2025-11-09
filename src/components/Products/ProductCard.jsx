import React from "react";
import Button from "../Button/Button";
import PropTypes from "prop-types";
import classNames from "classnames";
import IconFavorites from "./icons/star.svg?react";
import IconFavoritesFill from "./icons/star-fill.svg?react";
import CloseIcon from "./icons/x-lg.svg?react";
import { useDispatch, useSelector } from "react-redux";
import { selectorFavorites } from "@store/selectors";
import {
  actionToggleFavorite,
  actionOpenFirstModal,
  actionOpenSecondModal,
} from "@store/slices/app.slice";

function ProductCard(props) {
  const { product, className, btnText } = props;

  const favorites = useSelector(selectorFavorites);
  const dispatch = useDispatch();

  const isFavorite = favorites.some((fav) => fav.id === product.id);
  let price = product.price;

  if (product.count) {
    price = product.count * price;
  }

  function handleToggleFavorites() {
    dispatch(actionToggleFavorite(product));
  }

  function handleOpenModal() {
    if (className === "cart") {
      dispatch(actionOpenSecondModal(product));
    } else {
      dispatch(actionOpenFirstModal(product));
    }
  }

  return (
    <div className={classNames(`${className}__card`)}>
      {className !== "cart" && (
        <Button
          className="product__card-fav"
          type="button"
          onClick={handleToggleFavorites}
        >
          {isFavorite ? (
            <IconFavoritesFill className="product__card-fav-icon" />
          ) : (
            <IconFavorites className="product__card-fav-icon" />
          )}
        </Button>
      )}

      <img
        src={product.image}
        alt={product.name}
        className="product__card-image"
      />
      <div className={classNames(`${className}__card-desc`)}>
        <div className={classNames(`${className}__card-info`)}>
          <h3 className={classNames(`${className}__card-title`)}>
            {product.name} {product.count > 0 && `(x${product.count})`}
          </h3>
          <p className={classNames(`${className}__card-color`)}>
            Color: {product.color}
          </p>
        </div>
        <p className={classNames(`${className}__card-price`)}>{price}</p>
      </div>

      <div className={classNames(`${className}__card-footer`)}>
        <Button
          className={classNames(`${className}__card-btn`, {
            "btn--purple": btnText,
          })}
          type="button"
          onClick={handleOpenModal}
        >
          {btnText || <CloseIcon />}
        </Button>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.object,
  className: PropTypes.string,
  btnText: PropTypes.string,
};

export default ProductCard;
