import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "@mui/material";
import { Link, Navigate } from "react-router-dom";
import { LuCalendarDays, LuGift, LuHeart, LuReceipt, LuStar } from "react-icons/lu";
import Settings from "./Settings";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import { imageUrl } from "../../../lib/config";
import type { PointHistory } from "../../../lib/types/member";
import "../../../css/userPage.css";

export default function UserPage() {
  const { authMember } = useGlobals();
  const { t, i18n } = useTranslation();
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
          <p>{authMember.memberDesc || t("home.foodie")}</p>
          <div className="user-points-big">
            <LuStar />
            <b>{authMember.memberPoints ?? 0}</b>
            <span>{t("nav.points")}</span>
          </div>
          <div className="user-links">
            <Link to="/orders">
              <LuReceipt /> {t("user.myOrders")}
            </Link>
            <Link to="/favourites">
              <LuHeart /> {t("nav.favourites")}
            </Link>
            <Link to="/reservation">
              <LuCalendarDays /> {t("user.reservations")}
            </Link>
          </div>
        </aside>

        <div className="user-main">
          <h3 className="user-section-title">{t("user.settings")}</h3>
          <Settings />

          <h3 className="user-section-title">
            <LuGift /> {t("user.history")}
          </h3>
          <div className="points-history">
            {history.length === 0 ? (
              <p className="points-empty">
                {t("user.historyEmpty")}
              </p>
            ) : (
              history.map((h) => (
                <div className="points-row" key={h._id}>
                  <div>
                    <b>{t(`user.${h.pointReason}`, { defaultValue: h.pointReason })}</b>
                    <span>{new Date(h.createdAt).toLocaleString(i18n.resolvedLanguage, { dateStyle: "medium", timeStyle: "short" })}</span>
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
