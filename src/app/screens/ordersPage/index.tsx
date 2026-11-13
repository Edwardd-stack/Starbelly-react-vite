import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "@mui/material";
import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { Dispatch } from "@reduxjs/toolkit";
import { LuChefHat, LuCircleCheck, LuReceipt, LuStar, LuUtensils } from "react-icons/lu";
import OrderCard from "./OrderCard";
import PaymentDialog from "./PaymentDialog";
import { setFinishedOrders, setPausedOrders, setProcessOrders } from "./slice";
import { retrieveFinishedOrders, retrievePausedOrders, retrieveProcessOrders } from "./selector";
import OrderService from "../../services/OrderService";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import useSocket from "../../hooks/useSocket";
import { imageUrl } from "../../../lib/config";
import { OrderStatus } from "../../../lib/enums/order.enum";
import type { Order } from "../../../lib/types/order";
import { sweetConfirm, sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/orders.css";

/** REDUX SLICE **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPausedOrders: (data: Order[]) => dispatch(setPausedOrders(data)),
  setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
  setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});

const TABS = [
  { value: OrderStatus.PAUSE, label: "orders.toPay", icon: LuReceipt },
  { value: OrderStatus.PROCESS, label: "orders.cooking", icon: LuChefHat },
  { value: OrderStatus.FINISH, label: "orders.completed", icon: LuCircleCheck },
] as const;

export default function OrdersPage() {
  const { authMember, setAuthMember, orderBuilder, setOrderBuilder } = useGlobals();
  const { t } = useTranslation();
  const { setPausedOrders, setProcessOrders, setFinishedOrders } = actionDispatch(useDispatch());
  const pausedOrders = useSelector(retrievePausedOrders);
  const processOrders = useSelector(retrieveProcessOrders);
  const finishedOrders = useSelector(retrieveFinishedOrders);
  const [tab, setTab] = useState<OrderStatus>(OrderStatus.PAUSE);
  const [payingOrder, setPayingOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!authMember) return;
    const service = new OrderService();
    const inquiry = { page: 1, limit: 20 };
    service.getMyOrders({ ...inquiry, orderStatus: OrderStatus.PAUSE }).then(setPausedOrders);
    service.getMyOrders({ ...inquiry, orderStatus: OrderStatus.PROCESS }).then(setProcessOrders);
    service.getMyOrders({ ...inquiry, orderStatus: OrderStatus.FINISH }).then(setFinishedOrders);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderBuilder, authMember?._id]);

  // Oshxona "Tayyor" bossa — sahifa o'zi yangilanadi, ball ham yangilanadi
  useSocket<{ orderId: string; orderStatus: OrderStatus }>(
    "order:status",
    (payload) => {
      setOrderBuilder(new Date());
      if (payload.orderStatus === OrderStatus.FINISH) {
        sweetTopSmallSuccessAlert(t("orders.ready"), 3000);
        setTab(OrderStatus.FINISH);
        new MemberService().getMemberDetail().then(setAuthMember).catch(() => null);
      }
    },
    Boolean(authMember),
  );

  if (!authMember) return <Navigate to="/" replace />;

  /** HANDLERS **/
  const handleCancel = async (order: Order) => {
    try {
      if (!(await sweetConfirm(t("orders.cancelAsk")))) return;
      await new OrderService().cancelOrder(order._id);
      setOrderBuilder(new Date());
    } catch (err) {
      sweetErrorHandling(err);
    }
  };

  const lists: Record<string, Order[]> = {
    [OrderStatus.PAUSE]: pausedOrders,
    [OrderStatus.PROCESS]: processOrders,
    [OrderStatus.FINISH]: finishedOrders,
  };
  const current = lists[tab];

  return (
    <section className="orders-page">
      <Container className="orders-layout">
        <div className="orders-main">
          <div className="orders-tabs" role="tablist">
            {TABS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                role="tab"
                aria-selected={tab === value}
                className={tab === value ? "active" : ""}
                onClick={() => setTab(value)}
              >
                <Icon /> {t(label)}
                <span className="tab-count">{lists[value].length}</span>
              </button>
            ))}
          </div>

          {current.length === 0 ? (
            <div className="orders-empty">
              <LuUtensils />
              <p>{t("orders.empty")}</p>
            </div>
          ) : (
            <div className="orders-list">
              {current.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  onPay={setPayingOrder}
                  onCancel={handleCancel}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="orders-side">
          <div className="member-card">
            <img
              src={authMember.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg"}
              alt={authMember.memberNick}
            />
            <h4>{authMember.memberNick}</h4>
            <span>{authMember.memberPhone}</span>
            <div className="member-points">
              <LuStar /> {authMember.memberPoints ?? 0} {t("nav.points")}
            </div>
          </div>
          <div className="points-info">
            <h5>{t("orders.howTitle")}</h5>
            <p>{t("orders.howText")}</p>
          </div>
        </aside>
      </Container>

      <PaymentDialog order={payingOrder} member={authMember} onClose={() => setPayingOrder(null)} />
    </section>
  );
}
