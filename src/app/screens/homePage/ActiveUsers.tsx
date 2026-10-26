import { Container } from "@mui/material";
import { LuUtensils } from "react-icons/lu";
import { PiCrownSimpleFill, PiStarFill } from "react-icons/pi";
import Divider from "../../components/divider";

// Vaqtincha ma'lumot. 06-bosqichda backenddan keladi:
// memberService.getTopUsers()  →  GET /member/top-users
interface TopUser {
  _id: string;
  memberNick: string;
  memberDesc: string;
  memberImage?: string; // rasm bo'lmasa, bosh harf ko'rsatiladi
  memberPoints: number;
}

const TOP_USERS: TopUser[] = [
  { _id: "u1", memberNick: "Martin", memberDesc: "Burger lover", memberPoints: 128 },
  { _id: "u2", memberNick: "Sofia", memberDesc: "Sushi fan", memberPoints: 112 },
  { _id: "u3", memberNick: "Daniel", memberDesc: "Pasta expert", memberPoints: 97 },
  { _id: "u4", memberNick: "Yuna", memberDesc: "Salad queen", memberPoints: 85 },
];

// Rasmsiz avatarlar uchun ranglar (index bo'yicha navbat bilan)
const AVATAR_COLORS = ["#f5c332", "#ff8a65", "#7e9cf5", "#6cc4a1"];

export default function ActiveUsers() {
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
          <p className="users-kicker">Our community</p>
          <h2 className="users-title">Most active foodies</h2>
        </div>

        <div className="users-grid">
          {TOP_USERS.map((user, index) => (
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
                    src={user.memberImage}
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
              <p className="user-desc">{user.memberDesc}</p>
              <div className="user-points">
                <PiStarFill />
                {user.memberPoints} points
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
