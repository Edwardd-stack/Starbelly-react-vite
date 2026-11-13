import { configureStore } from "@reduxjs/toolkit";
import type { Action, ThunkAction } from "@reduxjs/toolkit";
import HomePageReducer from "./screens/homePage/slice";
import MenuPageReducer from "./screens/menuPage/slice";

export const store = configureStore({
  reducer: {
    homePage: HomePageReducer,
    menuPage: MenuPageReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
