import React, { useContext } from "react";
import ProductCard from "./ProductCard";
import "./Products.scss";
import PropTypes from "prop-types";
import classNames from "classnames";
import { ViewContext } from "context/ViewContext";

function ProductBoard({ products }) {
  const { view } = useContext(ViewContext);
  return (
    <div className={classNames("product__board", view)}>
      {products.map((product) => (
        <ProductCard
          className={classNames(view, "product")}
          key={product.id}
          product={product}
          btnText="Add to card"
        />
      ))}
    </div>
  );
}

ProductBoard.propTypes = {
  products: PropTypes.array,
};

export default ProductBoard;
