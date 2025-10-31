import React from "react";
import ProductCard from "components/Products/ProductCard";
import "./Cart.scss";
import { ModalImage } from "components/Modal";
import { useSelector, useDispatch } from "react-redux";
import {
  selectorCart,
  selectorSecondModal,
  selectorSelectedProduct,
} from "@store/selectors";
import {
  actionRemoveFromCart,
  actionCloseModal,
} from "@store/slices/app.slice";

function Cart() {
  const cart = useSelector(selectorCart);
  const dispatch = useDispatch();
  const isSecondModalOpen = useSelector(selectorSecondModal);
  const selectedProduct = useSelector(selectorSelectedProduct);

  function handleRemoveFromCart() {
    dispatch(actionRemoveFromCart(selectedProduct));
    dispatch(actionCloseModal());
  }
  function handleCloseModal() {
    dispatch(actionCloseModal());
  }

  return (
    <>
      <div className="cart">
        {cart.length === 0 && <h2>Your cart is empty</h2>}
        {cart.map((product) => (
          <ProductCard className="cart" key={product.id} product={product} />
        ))}
      </div>
      {isSecondModalOpen && selectedProduct && (
        <ModalImage
          imgSrc={selectedProduct.image}
          isOpen={isSecondModalOpen}
          onClose={handleCloseModal}
          onConfirm={handleRemoveFromCart}
          firstText="no"
          secondaryText="yes"
          title={selectedProduct.name}
          text="Do you want to delete this item from your cart?"
        />
      )}
    </>
  );
}

export default Cart;
