import { configureStore } from "@reduxjs/toolkit";
import { promptsSlice } from "./features/promptsSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      prompts: promptsSlice.reducer,
    },
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
