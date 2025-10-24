import React, { useEffect, useState } from "react";
import "./App.scss";
import ModalText from "../components/Modal/ModalText";
import ModalImage from "../components/Modal/ModalImage";
import Header from "../components/Header/Header";
import Home from "../pages/Home/Home";
import { Route, Routes } from "react-router";
import Cart from "../pages/Cart/Cart";
import Favorites from "../pages/Favorites/Favorites";

export default function App() {
  const [isFirstModalOpen, setIsFirstModalOpen] = useState(false);
  const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  function handleOpenModalText(product) {
    setSelectedProduct(product);
    setIsFirstModalOpen(true);
  }
  function handleOpenModalImage(product) {
    setSelectedProduct(product);
    setIsSecondModalOpen(true);
  }

  function handleCloseModalText() {
    setSelectedProduct(null);
    setIsFirstModalOpen(false);
  }
  function handleCloseModalImage() {
    setSelectedProduct(null);
    setIsSecondModalOpen(false);
  }

  function handleAddToCart(product) {
    const existingItem = cart.find((item) => item.id === product.id);
    let updated;
    if (existingItem) {
      updated = cart.map((item) =>
        item.id === product.id ? { ...item, count: item.count + 1 } : item
      );
    } else {
      updated = [...cart, { ...product, count: 1 }];
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    setSelectedProduct(null);
    setIsFirstModalOpen(false);
  }

  function handleRemoveFromCart(product) {
    const updated = cart
      .map((item) =>
        item.id === product.id ? { ...item, count: item.count - 1 } : item
      )
      .filter((item) => item.count > 0);

    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);
    handleCloseModalImage();
  }

  function toggleFavorites(product) {
    let updated;
    if (favorites.some((fav) => fav.id === product.id)) {
      updated = favorites.filter((fav) => fav.id !== product.id);
    } else {
      updated = [...favorites, product];
    }
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorites(updated);
  }

  useEffect(() => {
    fetch("/products.json")
      .then((result) => result.json())
      .then((data) => setProducts(data));
  }, []);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
    setFavorites(savedFavorites);
  }, []);

  return (
    <>
      <Header favorites={favorites} cart={cart} />
      <div className="main container">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                onOpenModal={handleOpenModalText}
                favorites={favorites}
                onToggleFavorites={toggleFavorites}
              />
            }
          />
          <Route
            path="/cart"
            element={<Cart cart={cart} onOpenModal={handleOpenModalImage} />}
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                onOpenModal={handleOpenModalText}
                onToggleFavorites={toggleFavorites}
              />
            }
          />
        </Routes>
        {isFirstModalOpen && selectedProduct && (
          <ModalText
            isOpen={isFirstModalOpen}
            onClose={handleCloseModalText}
            onConfirm={() => handleAddToCart(selectedProduct)}
            secondaryText="Add to cart"
            title={selectedProduct.name}
            text="Do you want to add this item in your cart?"
          />
        )}
        {isSecondModalOpen && selectedProduct && (
          <ModalImage
            imgSrc={selectedProduct.image}
            isOpen={isSecondModalOpen}
            onClose={handleCloseModalImage}
            onConfirm={() => handleRemoveFromCart(selectedProduct)}
            firstText="no"
            secondaryText="yes"
            title={selectedProduct.name}
            text="Do you want to delete this item from your cart?"
          />
        )}
      </div>
    </>
  );
}
