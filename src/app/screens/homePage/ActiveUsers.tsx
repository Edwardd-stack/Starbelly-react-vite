import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { LuUtensils } from "react-icons/lu";
import { PiCrownSimpleFill, PiStarFill } from "react-icons/pi";
import { useSelector } from "react-redux";
import Divider from "../../components/divider";
import { retrieveTopUsers } from "./selector";
import { imageUrl } from "../../../lib/config";

// Rasmsiz avatarlar uchun ranglar (index bo'yicha navbat bilan)
const AVATAR_COLORS = ["#f5c332", "#ff8a65", "#7e9cf5", "#6cc4a1"];

export default function ActiveUsers() {
  const topUsers = useSelector(retrieveTopUsers);
  const { t } = useTranslation();

  if (!topUsers.length) return null;

  return (
    <section className="active-users-frame">
      <Container>
        <div className="users-intro">
          <div className="users-divider">
            <Divider width="70" height="2" bg="#f5c332" />
            <span className="users-divider-icon">
              <LuUtensils />
            </span>
            <Divider width="70" height="2" bg="#f5c332" />
          </div>
          <p className="users-kicker">{t("home.usersKicker")}</p>
          <h2 className="users-title">{t("home.usersTitle")}</h2>
        </div>

        <div className="users-grid">
          {topUsers.map((user, index) => (
            <div className="user-card" key={user._id}>
              {index === 0 && (
                <span className="user-crown">
                  <PiCrownSimpleFill />
                </span>
              )}
              <span className="user-rank">#{index + 1}</span>

              <div className="user-ring">
                {user.memberImage ? (
                  <img
                    className="user-avatar"
                    src={imageUrl(user.memberImage)}
                    alt={user.memberNick}
                  />
                ) : (
                  <span
                    className="user-avatar"
                    style={{
                      background: AVATAR_COLORS[index % AVATAR_COLORS.length],
                    }}
                  >
                    {user.memberNick.charAt(0)}
                  </span>
                )}
              </div>

              <h4>{user.memberNick}</h4>
              <p className="user-desc">{user.memberDesc || t("home.foodie")}</p>
              <div className="user-points">
                <PiStarFill />
                {user.memberPoints} {t("nav.points")}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
