import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { sendRequest } from "../../helpers/sendRequest";

export const initialState = {
  isFirstModalOpen: false,
  isSecondModalOpen: false,
  favorites: JSON.parse(localStorage.getItem("favorites")) || [],
  cart: JSON.parse(localStorage.getItem("cart")) || [],
  selectedProduct: null,
  products: [],
};

export const actionFetchProducts = createAsyncThunk(
  "app/fetchProducts",
  async () => {
    const data = await sendRequest("/products.json");
    return data;
  }
);

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    actionOpenFirstModal: (state, { payload }) => {
      state.isFirstModalOpen = true;
      state.selectedProduct = payload;
    },
    actionOpenSecondModal: (state, { payload }) => {
      state.isSecondModalOpen = true;
      state.selectedProduct = payload;
    },
    actionCloseModal: (state) => {
      state.isFirstModalOpen = false;
      state.isSecondModalOpen = false;
      state.selectedProduct = null;
    },
    actionToggleFavorite: (state, { payload }) => {
      if (state.favorites.some((fav) => fav.id === payload.id)) {
        state.favorites = state.favorites.filter(
          (fav) => fav.id !== payload.id
        );
      } else {
        state.favorites.push(payload);
      }
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
    actionAddToCart: (state, { payload }) => {
      const existingItem = state.cart.find((item) => item.id === payload.id);
      if (existingItem) {
        state.cart = state.cart.map((item) =>
          item.id === payload.id ? { ...item, count: item.count + 1 } : item
        );
      } else {
        state.cart.push({ ...payload, count: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    actionRemoveFromCart: (state, { payload }) => {
      state.cart = state.cart
        .map((item) =>
          item.id === payload.id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0);

      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    actionCheckout: (state) => {
      const checkoutItems = JSON.parse(localStorage.getItem("cart")).map(
        (item) => item.name + " " + `(${item.count}) `
      );
      console.log(`Придбані товари: ${checkoutItems}`);
      state.cart = [];
      localStorage.removeItem("cart");
    },
  },
  extraReducers: (builder) => {
    builder.addCase(actionFetchProducts.fulfilled, (state, { payload }) => {
      state.products = payload;
    });
  },
});

export const {
  actionOpenFirstModal,
  actionOpenSecondModal,
  actionCloseModal,
  actionToggleFavorite,
  actionAddToCart,
  actionRemoveFromCart,
  actionCheckout,
} = appSlice.actions;

export default appSlice.reducer;
