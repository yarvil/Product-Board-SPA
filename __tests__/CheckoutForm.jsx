import CheckoutForm from "components/Form/CheckoutForm";
import { render } from "@testing-library/react";
import React from "react";
import { Provider } from "react-redux";
import store from "../src/store";

it("CheckoutForm snapshot", () => {
  const form = render(
    <Provider store={store}>
      <CheckoutForm />
    </Provider>
  );
  expect(form).toMatchSnapshot();
});
