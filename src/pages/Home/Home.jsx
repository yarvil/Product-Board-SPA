import React, { useEffect } from "react";
import ProductBoard from "components/Products/ProductBoard";
import { useDispatch, useSelector } from "react-redux";
import { selectorProducts } from "@store/selectors";
import { actionFetchProducts } from "@store/slices/app.slice";
import ViewToggle from "components/Button/ViewToggle";
import { ViewProvider } from "context/ViewContext";

function Home() {
  const products = useSelector(selectorProducts);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(actionFetchProducts());
  }, [dispatch]);

  return (
    <ViewProvider>
      <ViewToggle />
      <ProductBoard products={products} />
    </ViewProvider>
  );
}

export default Home;
