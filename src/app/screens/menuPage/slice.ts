import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MenuPageState } from "../../../lib/types/screen";
import type { ProductDetail, ProductList } from "../../../lib/types/product";

const initialState: MenuPageState = {
  products: [],
  total: 0,
  chosenProduct: null,
};

const menuPageSlice = createSlice({
  name: "menuPage",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<ProductList>) => {
      state.products = action.payload.list;
      state.total = action.payload.total;
    },
    setChosenProduct: (state, action: PayloadAction<ProductDetail | null>) => {
      state.chosenProduct = action.payload;
    },
  },
});

export const { setProducts, setChosenProduct } = menuPageSlice.actions;

const MenuPageReducer = menuPageSlice.reducer;
export default MenuPageReducer;
