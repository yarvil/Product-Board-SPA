import Header from "../src/components/Header/Header";
import React from "react";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import store from "../src/store";
import { BrowserRouter } from "react-router";

it("Header snapshot", () => {
  const header = render(
    <BrowserRouter>
      <Provider store={store}>
        <Header />
      </Provider>
    </BrowserRouter>
  );
  expect(header).toMatchSnapshot();
});
