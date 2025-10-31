import React, { useEffect } from "react";
import ProductBoard from "components/Products/ProductBoard";
import { useDispatch, useSelector } from "react-redux";
import { selectorProducts } from "@store/selectors";
import { actionFetchProducts } from "@store/slices/app.slice";

function Home() {
  const products = useSelector(selectorProducts);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(actionFetchProducts());
  }, [dispatch]);

  return <ProductBoard products={products} />;
}

export default Home;
