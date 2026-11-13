import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, IconButton } from "@mui/material";
import { LuX } from "react-icons/lu";
import { loadTossPayments, type TossPaymentsWidgets } from "@tosspayments/tosspayments-sdk";
import { formatWon } from "../../../lib/config";
import type { Order } from "../../../lib/types/order";
import type { Member } from "../../../lib/types/member";
import { sweetErrorHandling } from "../../../lib/sweetAlert";

interface PaymentDialogProps {
  order: Order | null;
  member: Member;
  onClose: () => void;
}

const clientKey = import.meta.env.VITE_TOSS_CLIENT_KEY;

/** Toss Payments to'lov oynasi (test rejim). Tasdiqlash — /payment/success'da serverda. */
export default function PaymentDialog({ order, member, onClose }: PaymentDialogProps) {
  const widgetsRef = useRef<TossPaymentsWidgets | null>(null);
  const { t } = useTranslation();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!order) return;
    let cancelled = false;
    setReady(false);

    (async () => {
      try {
        const tossPayments = await loadTossPayments(clientKey);
        const widgets = tossPayments.widgets({ customerKey: member._id });
        await widgets.setAmount({ currency: "KRW", value: order.orderTotal });
        await Promise.all([
          widgets.renderPaymentMethods({ selector: "#toss-methods", variantKey: "DEFAULT" }),
          widgets.renderAgreement({ selector: "#toss-agreement", variantKey: "AGREEMENT" }),
        ]);
        if (!cancelled) {
          widgetsRef.current = widgets;
          setReady(true);
        }
      } catch (err) {
        if (!cancelled) sweetErrorHandling(err);
      }
    })();

    return () => {
      cancelled = true;
      widgetsRef.current = null;
    };
  }, [order, member._id]);

  const handlePay = async () => {
    if (!order || !widgetsRef.current) return;
    const first = order.productData[0]?.productName ?? "Starbelly order";
    const more = order.orderItems.length - 1;
    try {
      await widgetsRef.current.requestPayment({
        orderId: order._id,
        orderName: more > 0 ? `${first} +${more}` : first,
        customerName: member.memberNick,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch (err) {
      sweetErrorHandling(err);
    }
  };

  return (
    <Dialog open={Boolean(order)} onClose={onClose} maxWidth="sm" fullWidth className="pay-dialog">
      <div className="pay-modal">
        <div className="pay-head">
          <div>
            <span className="pay-kicker">Toss Payments · test mode</span>
            <h3>{t("orders.payTitle", { amount: order ? formatWon(order.orderTotal) : "" })}</h3>
          </div>
          <IconButton onClick={onClose} aria-label="Close">
            <LuX />
          </IconButton>
        </div>
        <div id="toss-methods" />
        <div id="toss-agreement" />
        <button className="pay-btn" onClick={handlePay} disabled={!ready}>
          {ready ? t("orders.payBtn") : t("orders.payLoading")}
        </button>
        <p className="pay-note">{t("orders.payNote")}</p>
      </div>
    </Dialog>
  );
}
