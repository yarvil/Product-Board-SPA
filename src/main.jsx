import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "styles/styles.css";
import App from "./App/App";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import store from "@store/index.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>
);
