import React from "react";
import ProductCard from "../../components/Products/ProductCard";
import "./Cart.scss";
import PropTypes from "prop-types";

function Cart(props) {
  const { cart, onOpenModal } = props;

  return (
    <div className="cart">
      {cart.length === 0 && <h2>Your cart is empty</h2>}
      {cart.map((product) => (
        <ProductCard
          className="cart"
          key={product.id}
          product={product}
          onOpenModal={onOpenModal}
        />
      ))}
    </div>
  );
}

Cart.propTypes = {
  cart: PropTypes.array,
  onOpenModal: PropTypes.func,
};

export default Cart;
