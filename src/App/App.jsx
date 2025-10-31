import React from "react";
import "./App.scss";
import ModalText from "components/Modal/ModalText";
import Header from "components/Header/Header";
import { AppRouter } from "router";
import { useSelector, useDispatch } from "react-redux";
import { selectorFirstModal, selectorSelectedProduct } from "@store/selectors";
import { actionAddToCart, actionCloseModal } from "@store/slices/app.slice";

export default function App() {
  const dispatch = useDispatch();
  const isFirstModalOpen = useSelector(selectorFirstModal);
  const selectedProduct = useSelector(selectorSelectedProduct);

  function handleAddToCart() {
    dispatch(actionAddToCart(selectedProduct));
    dispatch(actionCloseModal());
  }

  function handleCloseModal() {
    dispatch(actionCloseModal());
  }

  return (
    <>
      <Header />
      <div className="main container">
        <AppRouter />
        {isFirstModalOpen && selectedProduct && (
          <ModalText
            isOpen={isFirstModalOpen}
            onConfirm={handleAddToCart}
            onClose={handleCloseModal}
            secondaryText="Add to cart"
            title={selectedProduct.name}
            text="Do you want to add this item in your cart?"
          />
        )}
      </div>
    </>
  );
}
