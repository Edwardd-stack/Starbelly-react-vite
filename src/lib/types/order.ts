import type { OrderStatus } from "../enums/order.enum";
import type { Product } from "./product";

export interface OrderItem {
  _id: string;
  itemQuantity: number;
  itemPrice: number;
  orderId: string;
  productId: string;
}

export interface Order {
  _id: string;
  orderTotal: number;
  orderDelivery: number;
  orderStatus: OrderStatus;
  memberId: string;
  createdAt: Date;
  updatedAt: Date;
  /** aggregation'dan **/
  orderItems: OrderItem[];
  productData: Product[];
}

/** Narxni yubormaymiz — server o'zi hisoblaydi */
export interface OrderItemInput {
  productId: string;
  itemQuantity: number;
}

export interface OrderInquiry {
  page: number;
  limit: number;
  orderStatus: OrderStatus;
}
