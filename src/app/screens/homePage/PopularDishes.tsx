import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { IoArrowBack, IoArrowForward, IoHeartOutline } from "react-icons/io5";
import {
  MdOutlineRemoveRedEye,
  MdAddShoppingCart,
  MdRestaurantMenu,
} from "react-icons/md";
import { LuUtensils } from "react-icons/lu";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Divider from "../../components/divider";
import { retrievePopularDishes } from "./selector";
import { formatCount, formatWon, imageUrl } from "../../../lib/config";
import type { CartItem } from "../../../lib/types/search";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "swiper/css";

interface PopularDishesProps {
  onAdd: (item: CartItem) => void;
}

export default function PopularDishes({ onAdd }: PopularDishesProps) {
  const popularDishes = useSelector(retrievePopularDishes);
  const { t } = useTranslation();
  const navigate = useNavigate();

  if (!popularDishes.length) return null;

  return (
    <section className="popular-dishes-frame">
      <Container>
        {/* Bo'lim kirishi: bezakli ajratuvchi */}
        <div className="popular-intro">
          <div className="popular-divider">
            <Divider width="70" height="2" bg="#f5c332" />
            <span className="divider-icon">
              <LuUtensils />
            </span>
            <Divider width="70" height="2" bg="#f5c332" />
          </div>
          <p className="popular-kicker">{t("home.popularKicker")}</p>
        </div>

        <div className="popular-head">
          <h2 className="popular-title">{t("home.popularTitle")}</h2>

          <div className="popular-actions">
            <button className="slider-btn popular-prev" aria-label="Previous">
              <IoArrowBack />
            </button>
            <button className="slider-btn popular-next" aria-label="Next">
              <IoArrowForward />
            </button>
            <Link to="/menu" className="full-menu-btn">
              <MdRestaurantMenu />
              <span>{t("home.fullMenu")}</span>
            </Link>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{ prevEl: ".popular-prev", nextEl: ".popular-next" }}
          loop={popularDishes.length > 4}
          speed={800}
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 1.25 },
            560: { slidesPerView: 2, spaceBetween: 20 },
            900: { slidesPerView: 3, spaceBetween: 24 },
            1200: { slidesPerView: 4, spaceBetween: 30 },
          }}
        >
          {popularDishes.map((dish) => (
            <SwiperSlide key={dish._id}>
              <div className="dish-card">
                <div className="dish-img" onClick={() => navigate(`/menu/${dish._id}`)}>
                  <img src={imageUrl(dish.productImages[0])} alt={dish.productName} />

                  {/* Narx yorlig'i: chap yuqori burchakda doim ko'rinadi */}
                  <div className="dish-price-tag">
                    {formatWon(dish.productPrice)}
                  </div>

                  {/* Hover'da: chapda like, o'ngda ko'rishlar soni */}
                  <div className="dish-overlay">
                    <span className="dish-like-float" aria-label="Likes">
                      <IoHeartOutline />
                    </span>
                    <span className="dish-views">
                      <MdOutlineRemoveRedEye />
                      {formatCount(dish.productViews)}
                    </span>
                  </div>
                </div>

                <div className="dish-title">
                  <img className="dish-avatar" src={imageUrl(dish.productImages[0])} alt="" />
                  <h3 className="dish-name">{dish.productName}</h3>
                </div>

                <div className="dish-meta">
                  <span className="dish-like" aria-label="Likes">
                    <IoHeartOutline />
                    <span>{formatCount(dish.productLikes)}</span>
                  </span>
                  <span className="dish-dot" />
                  <span className="dish-meta-views">
                    <MdOutlineRemoveRedEye />
                    {formatCount(dish.productViews)}
                  </span>
                </div>

                <button
                  className="dish-cart"
                  aria-label="Add to basket"
                  onClick={() => {
                    onAdd({
                      _id: dish._id,
                      name: dish.productName,
                      price: dish.productPrice,
                      image: dish.productImages[0],
                      quantity: 1,
                    });
                    sweetTopSmallSuccessAlert(t("home.added", { name: dish.productName }), 1200);
                  }}
                >
                  <MdAddShoppingCart />
                  <span>{t("home.addToBasket")}</span>
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}
