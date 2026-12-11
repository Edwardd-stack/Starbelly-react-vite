import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { IoArrowForward } from "react-icons/io5";
import { LuUtensils } from "react-icons/lu";
import { PiSparkleFill } from "react-icons/pi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Divider from "../../components/divider";
import LikeButton from "../../components/likeButton";
import { retrieveNewDishes } from "./selector";
import { formatWon, imageUrl } from "../../../lib/config";

export default function NewDishes() {
  const newDishes = useSelector(retrieveNewDishes);
  const { t } = useTranslation();
  const navigate = useNavigate();

  if (!newDishes.length) return null;

  return (
    <section className="new-dishes-frame">
      <Container>
        <div className="new-band">
          {/* Kirish: PopularDishes bilan bir uslubda */}
          <div className="new-intro">
            <div className="new-divider">
              <Divider width="70" height="2" bg="#f5c332" />
              <span className="new-divider-icon">
                <LuUtensils />
              </span>
              <Divider width="70" height="2" bg="#f5c332" />
            </div>
            <p className="new-kicker">{t("home.newKicker")}</p>
            <h2 className="new-title">{t("home.newTitle")}</h2>
          </div>

          <div className="new-grid">
            {newDishes.map((dish) => (
              <div className="new-card" key={dish._id} onClick={() => navigate(`/menu/${dish._id}`)}>
                <span className="new-badge">
                  <PiSparkleFill />
                  NEW
                </span>
                <LikeButton product={dish} className="like-round" />

                <div className="new-img">
                  <img src={imageUrl(dish.productImages[0])} alt={dish.productName} />
                </div>

                <h3 className="new-name">{dish.productName}</h3>
                <p className="new-desc">{dish.productDesc}</p>

                <div className="new-foot">
                  <span className="new-price">
                    {formatWon(dish.productPrice)}
                  </span>
                  <button className="new-go" aria-label="View dish">
                    <IoArrowForward />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
