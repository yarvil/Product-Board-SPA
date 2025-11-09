export const selectorFavorites = (store) => store.app.favorites;
export const selectorCart = (store) => store.app.cart;
export const selectorFirstModal = (store) => store.app.isFirstModalOpen;
export const selectorSecondModal = (store) => store.app.isSecondModalOpen;
export const selectorSelectedProduct = (store) => store.app.selectedProduct;
export const selectorProducts = (store) => store.app.products;
export const selectorTotalPrice = (store) =>
  store.app.cart.reduce((sum, item) => sum + item.price * item.count, 0);
