import React from "react";
import Button from "../Button/Button";
import PropTypes from "prop-types";
import classNames from "classnames";
import IconFavorites from "../../../public/images/icons/star.svg?react";
import IconFavoritesFill from "../../../public/images/icons/star-fill.svg?react";
import CloseIcon from "../../../public/images/icons/x-lg.svg?react";

function ProductCard(props) {
  const {
    product,
    onOpenModal,
    favorites = [],
    onToggleFavorites,
    className,
    btnText,
  } = props;
  const isFavorite = favorites.some((fav) => fav.id === product.id);
  let price = product.price;

  if (product.count) {
    price = product.count * price;
  }

  return (
    <div className={classNames(`${className}__card`)}>
      {className !== "cart" && (
        <Button
          className="product__card-fav"
          type="button"
          onClick={() => onToggleFavorites(product)}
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
            {product.name} {product.count > 0 && `(${product.count})`}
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
          onClick={() => onOpenModal(product)}
        >
          {btnText || <CloseIcon />}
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
  className: PropTypes.string,
  btnText: PropTypes.string,
};

export default ProductCard;
