import { useRoutes } from "react-router";
import Home from "pages/Home/Home";
import Cart from "pages/Cart/Cart";
import Favorites from "pages/Favorites/Favorites";

const RootRouter = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "/favorites",
    element: <Favorites />,
  },
];

export const AppRouter = () => useRoutes(RootRouter);
