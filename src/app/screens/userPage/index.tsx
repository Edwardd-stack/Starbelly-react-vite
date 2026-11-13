import { useEffect, useState } from "react";
import { Container } from "@mui/material";
import { Link, Navigate } from "react-router-dom";
import { LuCalendarDays, LuGift, LuReceipt, LuStar } from "react-icons/lu";
import Settings from "./Settings";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import { imageUrl } from "../../../lib/config";
import type { PointHistory } from "../../../lib/types/member";
import "../../../css/userPage.css";

const REASON_LABEL: Record<string, string> = {
  ORDER_FINISH: "Order completed",
  ADMIN_ADJUST: "Adjusted by Starbelly",
};

export default function UserPage() {
  const { authMember } = useGlobals();
  const [history, setHistory] = useState<PointHistory[]>([]);

  useEffect(() => {
    if (!authMember) return;
    new MemberService().getPointHistory().then(setHistory).catch(() => null);
  }, [authMember]);

  if (!authMember) return <Navigate to="/" replace />;

  return (
    <section className="user-page">
      <Container className="user-layout">
        <aside className="user-profile">
          <img
            src={authMember.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg"}
            alt={authMember.memberNick}
          />
          <h3>{authMember.memberNick}</h3>
          <p>{authMember.memberDesc || "Starbelly foodie"}</p>
          <div className="user-points-big">
            <LuStar />
            <b>{authMember.memberPoints ?? 0}</b>
            <span>points</span>
          </div>
          <div className="user-links">
            <Link to="/orders">
              <LuReceipt /> My orders
            </Link>
            <Link to="/reservation">
              <LuCalendarDays /> Reservations
            </Link>
          </div>
        </aside>

        <div className="user-main">
          <h3 className="user-section-title">Profile settings</h3>
          <Settings />

          <h3 className="user-section-title">
            <LuGift /> Points history
          </h3>
          <div className="points-history">
            {history.length === 0 ? (
              <p className="points-empty">
                Points appear here after your first completed order (₩1,000 = 1 point).
              </p>
            ) : (
              history.map((h) => (
                <div className="points-row" key={h._id}>
                  <div>
                    <b>{REASON_LABEL[h.pointReason] ?? h.pointReason}</b>
                    <span>{new Date(h.createdAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short" })}</span>
                  </div>
                  <span className={h.pointAmount >= 0 ? "points-plus" : "points-minus"}>
                    {h.pointAmount >= 0 ? "+" : ""}
                    {h.pointAmount}
                  </span>
                  <span className="points-balance">= {h.balanceAfter}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
