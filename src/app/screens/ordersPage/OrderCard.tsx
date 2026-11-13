import { LuChefHat, LuCircleCheck, LuCreditCard, LuX } from "react-icons/lu";
import { formatWon, imageUrl } from "../../../lib/config";
import { OrderStatus } from "../../../lib/enums/order.enum";
import type { Order } from "../../../lib/types/order";

interface OrderCardProps {
  order: Order;
  onPay?: (order: Order) => void;
  onCancel?: (order: Order) => void;
}

const POINT_PER_KRW = 1000;

export default function OrderCard({ order, onPay, onCancel }: OrderCardProps) {
  const date = new Date(order.createdAt).toLocaleString("ko-KR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article className="order-card">
      <header className="order-card-head">
        <div>
          <span className="order-id">#{order._id.slice(-6).toUpperCase()}</span>
          <span className="order-date">{date}</span>
        </div>
        {order.orderStatus === OrderStatus.PROCESS && (
          <span className="order-live">
            <LuChefHat /> Cooking now
          </span>
        )}
        {order.orderStatus === OrderStatus.FINISH && (
          <span className="order-done">
            <LuCircleCheck /> +{Math.floor(order.orderTotal / POINT_PER_KRW)} points
          </span>
        )}
      </header>

      <ul className="order-items">
        {order.orderItems.map((item) => {
          const product = order.productData.find((p) => p._id === item.productId);
          return (
            <li key={item._id}>
              <img src={imageUrl(product?.productImages[0])} alt="" />
              <span className="order-item-name">{product?.productName ?? "Dish"}</span>
              <span className="order-item-qty">
                {formatWon(item.itemPrice)} × {item.itemQuantity}
              </span>
              <b>{formatWon(item.itemPrice * item.itemQuantity)}</b>
            </li>
          );
        })}
      </ul>

      <footer className="order-card-foot">
        <div className="order-sum">
          <span>
            Delivery {order.orderDelivery ? formatWon(order.orderDelivery) : "free"}
          </span>
          <b>{formatWon(order.orderTotal)}</b>
        </div>
        {order.orderStatus === OrderStatus.PAUSE && (
          <div className="order-actions">
            <button className="order-cancel" onClick={() => onCancel?.(order)}>
              <LuX /> Cancel
            </button>
            <button className="order-pay" onClick={() => onPay?.(order)}>
              <LuCreditCard /> Pay now
            </button>
          </div>
        )}
      </footer>
    </article>
  );
}
