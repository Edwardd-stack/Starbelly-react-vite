import { createSelector } from "@reduxjs/toolkit";
import type { AppRootState } from "../../../lib/types/screen";

const selectMenuPage = (state: AppRootState) => state.menuPage;

export const retrieveProducts = createSelector(selectMenuPage, (menuPage) => menuPage.products);

export const retrieveTotal = createSelector(selectMenuPage, (menuPage) => menuPage.total);

export const retrieveChosenProduct = createSelector(
  selectMenuPage,
  (menuPage) => menuPage.chosenProduct,
);
