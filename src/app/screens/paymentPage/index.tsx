import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "@mui/material";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { LuCircleCheck, LuCircleX, LuLoader } from "react-icons/lu";
import PaymentService from "../../services/PaymentService";
import { useGlobals } from "../../hooks/useGlobals";
import { formatWon } from "../../../lib/config";
import "../../../css/orders.css";

/** Toss redirect sahifasi: /payment/success yoki /payment/fail */
export default function PaymentPage() {
  const { result } = useParams<{ result: string }>();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { setOrderBuilder } = useGlobals();
  const { t } = useTranslation();
  const [state, setState] = useState<"loading" | "done" | "error">(
    result === "success" ? "loading" : "error",
  );
  const [message, setMessage] = useState(params.get("message") ?? "Payment was not completed.");
  const sent = useRef(false); // StrictMode'da ikki marta yuborilmasin

  const amount = Number(params.get("amount"));

  useEffect(() => {
    if (result !== "success" || sent.current) return;
    sent.current = true;

    new PaymentService()
      .confirmPayment({
        paymentKey: params.get("paymentKey") ?? "",
        orderId: params.get("orderId") ?? "",
        amount,
      })
      .then(() => {
        setState("done");
        setOrderBuilder(new Date());
        setTimeout(() => navigate("/orders"), 2500);
      })
      .catch((err) => {
        setState("error");
        setMessage(err?.response?.data?.message ?? "Payment confirmation failed.");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  return (
    <section className="payment-result">
      <Container className="payment-result-card">
        {state === "loading" && (
          <>
            <LuLoader className="spin" />
            <h3>{t("orders.confirming")}</h3>
          </>
        )}
        {state === "done" && (
          <>
            <LuCircleCheck className="ok" />
            <h3>{t("orders.paid", { amount: formatWon(amount) })}</h3>
            <p>{t("orders.paidText")}</p>
            <Link to="/orders">{t("orders.goOrders")}</Link>
          </>
        )}
        {state === "error" && (
          <>
            <LuCircleX className="fail" />
            <h3>{t("orders.failed")}</h3>
            <p>{message}</p>
            <Link to="/orders">{t("orders.backOrders")}</Link>
          </>
        )}
      </Container>
    </section>
  );
}
