import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./slices/app.slice";

export default configureStore({
  reducer: {
    app: appReducer,
  },
});
