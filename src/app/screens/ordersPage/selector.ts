import { createSelector } from "@reduxjs/toolkit";
import type { AppRootState } from "../../../lib/types/screen";

const selectOrdersPage = (state: AppRootState) => state.ordersPage;

export const retrievePausedOrders = createSelector(selectOrdersPage, (s) => s.pausedOrders);

export const retrieveProcessOrders = createSelector(selectOrdersPage, (s) => s.processOrders);

export const retrieveFinishedOrders = createSelector(selectOrdersPage, (s) => s.finishedOrders);
