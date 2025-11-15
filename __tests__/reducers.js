import appReducer, {
  actionOpenFirstModal,
  actionOpenSecondModal,
  actionCloseModal,
  actionToggleFavorite,
  actionAddToCart,
  actionRemoveFromCart,
  actionCheckout,
  initialState,
} from "../src/store/slices/app.slice";

const testingState = {
  ...initialState,
  cart: [
    { id: 1, count: 3 },
    { id: 2, count: 1 },
  ],
  favorites: [{ id: 1 }, { id: 2 }],
};

describe("test for reducers", () => {
  it("should open modalFirst", () => {
    const result = appReducer(initialState, actionOpenFirstModal({ id: 1 }));
    expect(result.isFirstModalOpen).toBe(true);
    expect(result.selectedProduct).toEqual({ id: 1 });
  });

  it("should open modalSecond", () => {
    const result = appReducer(initialState, actionOpenSecondModal({ id: 1 }));
    expect(result.isSecondModalOpen).toBe(true);
    expect(result.selectedProduct).toEqual({ id: 1 });
  });

  it("should close both modals and clear selectedProduct", () => {
    const state = {
      ...initialState,
      isFirstModalOpen: true,
      isSecondModalOpen: true,
      selectedProduct: { id: 1 },
    };

    const result = appReducer(state, actionCloseModal());
    expect(result.isFirstModalOpen).toBe(false);
    expect(result.isSecondModalOpen).toBe(false);
    expect(result.selectedProduct).toBe(null);
  });

  it("should add to favorites", () => {
    const result = appReducer(initialState, actionToggleFavorite({ id: 1 }));
    expect(result.favorites).toEqual([{ id: 1 }]);
  });

  it("should remove from favorites", () => {
    const result = appReducer(testingState, actionToggleFavorite({ id: 1 }));
    expect(result.favorites).toEqual([{ id: 2 }]);
  });

  it("should add to cart", () => {
    const result = appReducer(initialState, actionAddToCart({ id: 1 }));
    expect(result.cart).toEqual([{ count: 1, id: 1 }]);
  });

  it("should remove from cart", () => {
    const result = appReducer(testingState, actionRemoveFromCart({ id: 2 }));
    expect(result.cart).toEqual([{ count: 3, id: 1 }]);
  });

  it("should remove from cart 1 item of product", () => {
    const result = appReducer(testingState, actionRemoveFromCart({ id: 1 }));
    expect(result.cart).toEqual([
      { count: 2, id: 1 },
      { count: 1, id: 2 },
    ]);
  });

  it("should clear cart", () => {
    const result = appReducer(testingState, actionCheckout());
    expect(result.cart).toEqual([]);
  });
});
