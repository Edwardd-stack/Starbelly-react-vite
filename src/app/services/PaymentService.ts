import axios from "axios";
import { serverApi } from "../../lib/config";
import type { PaymentConfirmInput } from "../../lib/types/payment";
import type { Order } from "../../lib/types/order";

class PaymentService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  // successUrl'dan kelgan qiymatlar serverga — summa va to'lovni server tekshiradi
  public async confirmPayment(input: PaymentConfirmInput): Promise<{ order: Order }> {
    const result = await axios.post(`${this.path}/payment/confirm`, input, {
      withCredentials: true,
    });
    return result.data;
  }
}

export default PaymentService;
