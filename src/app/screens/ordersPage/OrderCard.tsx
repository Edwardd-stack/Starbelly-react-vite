import { LuChefHat, LuCircleCheck, LuCreditCard, LuX } from "react-icons/lu";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();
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
            <LuChefHat /> {t("orders.cookingNow")}
          </span>
        )}
        {order.orderStatus === OrderStatus.FINISH && (
          <span className="order-done">
            <LuCircleCheck /> {t("orders.plusPoints", { count: Math.floor(order.orderTotal / POINT_PER_KRW) })}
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
            {t("orders.delivery")} {order.orderDelivery ? formatWon(order.orderDelivery) : t("orders.free")}
          </span>
          <b>{formatWon(order.orderTotal)}</b>
        </div>
        {order.orderStatus === OrderStatus.PAUSE && (
          <div className="order-actions">
            <button className="order-cancel" onClick={() => onCancel?.(order)}>
              <LuX /> {t("orders.cancel")}
            </button>
            <button className="order-pay" onClick={() => onPay?.(order)}>
              <LuCreditCard /> {t("orders.pay")}
            </button>
          </div>
        )}
      </footer>
    </article>
  );
}
