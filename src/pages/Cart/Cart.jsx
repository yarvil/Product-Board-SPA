import React from "react";
import ProductCard from "components/Products/ProductCard";
import "./Cart.scss";
import { ModalImage } from "components/Modal";
import { useSelector, useDispatch } from "react-redux";
import {
  selectorCart,
  selectorSecondModal,
  selectorSelectedProduct,
  selectorTotalPrice,
} from "@store/selectors";
import {
  actionRemoveFromCart,
  actionCloseModal,
} from "@store/slices/app.slice";
import CheckoutForm from "components/Form/CheckoutForm";

function Cart() {
  const cart = useSelector(selectorCart);
  const dispatch = useDispatch();
  const isSecondModalOpen = useSelector(selectorSecondModal);
  const selectedProduct = useSelector(selectorSelectedProduct);
  const totalPrice = useSelector(selectorTotalPrice);

  function handleRemoveFromCart() {
    dispatch(actionRemoveFromCart(selectedProduct));
    dispatch(actionCloseModal());
  }
  function handleCloseModal() {
    dispatch(actionCloseModal());
  }

  return (
    <div className="cart-container">
      {cart.length === 0 && <h2>Your cart is empty</h2>}
      {cart.length > 0 && (
        <>
          <CheckoutForm />
          <div className="cart">
            {cart.map((product) => (
              <ProductCard
                className="cart"
                key={product.id}
                product={product}
              />
            ))}
            <div className="divider"></div>
            <div className="products-total">
              <h3 className="total-price">Загальна сума:</h3>
              <p className="total-price">{totalPrice} ₴</p>
            </div>
          </div>
        </>
      )}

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
    </div>
  );
}

export default Cart;
