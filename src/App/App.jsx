import React, { useEffect, useState } from "react";
import "./App.scss";
import ModalText from "../components/Modal/ModalText";
import ProductBoard from "../components/Products/ProductBoard";
import Header from "../components/Header/Header";

export default function App() {
  const [isFirstModalOpen, setIsFirstModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  function handleOpenModal(product) {
    setSelectedProduct(product);
    setIsFirstModalOpen(true);
  }

  function handleCloseModal() {
    setSelectedProduct(null);
    setIsFirstModalOpen(false);
  }

  function handleAddToCart(product) {
    const updated = [...cart, product];
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    setSelectedProduct(null);
    setIsFirstModalOpen(false);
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
      <ProductBoard
        products={products}
        onOpenModal={handleOpenModal}
        favorites={favorites}
        onToggleFavorites={toggleFavorites}
      />
      {isFirstModalOpen && selectedProduct && (
        <ModalText
          isOpen={isFirstModalOpen}
          onClose={handleCloseModal}
          onConfirm={() => handleAddToCart(selectedProduct)}
          secondaryText="Add to cart"
          title={selectedProduct.name}
          text="Do you want to add this item in your cart?"
        />
      )}
    </>
  );
}
