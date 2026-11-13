import type { Member } from "./member";
import type { Order } from "./order";
import type { Product, ProductDetail } from "./product";

/** REACT APP STATE **/
export interface AppRootState {
  homePage: HomePageState;
  menuPage: MenuPageState;
  ordersPage: OrdersPageState;
}

/** HOME PAGE **/
export interface HomePageState {
  popularDishes: Product[];
  newDishes: Product[];
  topUsers: Member[];
}

/** MENU PAGE **/
export interface MenuPageState {
  products: Product[];
  total: number;
  chosenProduct: ProductDetail | null;
}

/** ORDERS PAGE **/
export interface OrdersPageState {
  pausedOrders: Order[];
  processOrders: Order[];
  finishedOrders: Order[];
}
