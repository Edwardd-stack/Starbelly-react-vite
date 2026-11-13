import axios from "axios";
import { serverApi } from "../../lib/config";
import type { CartItem } from "../../lib/types/search";
import type { Order, OrderInquiry } from "../../lib/types/order";

class OrderService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  // Faqat mahsulot va soni yuboriladi — narxni server bazadan hisoblaydi
  public async createOrder(input: CartItem[]): Promise<Order> {
    const body = input.map((item) => ({ productId: item._id, itemQuantity: item.quantity }));
    const result = await axios.post(`${this.path}/order/create`, body, { withCredentials: true });
    return result.data;
  }

  public async getMyOrders(input: OrderInquiry): Promise<Order[]> {
    const url = `${this.path}/order/all?page=${input.page}&limit=${input.limit}&orderStatus=${input.orderStatus}`;
    const result = await axios.get(url, { withCredentials: true });
    return result.data;
  }

  public async cancelOrder(orderId: string): Promise<Order> {
    const result = await axios.post(
      `${this.path}/order/cancel`,
      { orderId, orderStatus: "DELETE" },
      { withCredentials: true },
    );
    return result.data;
  }
}

export default OrderService;
