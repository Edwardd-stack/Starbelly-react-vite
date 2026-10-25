import { Container } from "@mui/material";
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
import Divider from "../../components/divider";
import "swiper/css";

// Vaqtincha ma'lumot. 06-bosqichda backenddan keladi
interface PopularDish {
  _id: string;
  productName: string;
  productPrice: number;
  productViews: number;
  productLikes: number;
  productImage: string;
}

const POPULAR_DISHES: PopularDish[] = [
  {
    _id: "1",
    productName: "Smoky Burger",
    productPrice: 14,
    productViews: 10400,
    productLikes: 117,
    productImage: "/img/smoky-burger.webp",
  },
  {
    _id: "2",
    productName: "Veggie Bowl",
    productPrice: 11,
    productViews: 8200,
    productLikes: 96,
    productImage: "/img/veggie-bowl.webp",
  },
  {
    _id: "3",
    productName: "Salmon Sushi",
    productPrice: 18,
    productViews: 7600,
    productLikes: 143,
    productImage: "/img/salmon-sushi.webp",
  },
  {
    _id: "4",
    productName: "Creamy Pasta",
    productPrice: 13,
    productViews: 6900,
    productLikes: 88,
    productImage: "/img/creamy-pasta.webp",
  },
  {
    _id: "5",
    productName: "Double Cheese Burger",
    productPrice: 16,
    productViews: 5300,
    productLikes: 71,
    productImage: "/img/smoky-burger.webp",
  },
  {
    _id: "6",
    productName: "Green Bowl",
    productPrice: 10,
    productViews: 4800,
    productLikes: 64,
    productImage: "/img/veggie-bowl.webp",
  },
  {
    _id: "7",
    productName: "Dragon Roll",
    productPrice: 19,
    productViews: 4100,
    productLikes: 59,
    productImage: "/img/salmon-sushi.webp",
  },
  {
    _id: "8",
    productName: "Pasta Bolognese",
    productPrice: 12,
    productViews: 3700,
    productLikes: 42,
    productImage: "/img/creamy-pasta.webp",
  },
];

// 10400 -> "10K", 117 -> "117"
const formatCount = (value: number): string =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(value);

export default function PopularDishes() {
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
          <p className="popular-kicker">Our bestsellers</p>
        </div>

        <div className="popular-head">
          <h2 className="popular-title">Most popular dishes</h2>

          <div className="popular-actions">
            <button className="slider-btn popular-prev" aria-label="Previous">
              <IoArrowBack />
            </button>
            <button className="slider-btn popular-next" aria-label="Next">
              <IoArrowForward />
            </button>
            <Link to="/menu" className="full-menu-btn">
              <MdRestaurantMenu />
              <span>Full menu</span>
            </Link>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{ prevEl: ".popular-prev", nextEl: ".popular-next" }}
          loop={true}
          speed={800}
          spaceBetween={30}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 4 },
          }}
        >
          {POPULAR_DISHES.map((dish) => (
            <SwiperSlide key={dish._id}>
              <div className="dish-card">
                <div className="dish-img">
                  <img src={dish.productImage} alt={dish.productName} />

                  {/* Narx yorlig'i: chap yuqori burchakda doim ko'rinadi */}
                  <div className="dish-price-tag">
                    <sup>$</sup>
                    {dish.productPrice}
                  </div>

                  {/* Hover'da: chapda like, o'ngda ko'rishlar soni */}
                  <div className="dish-overlay">
                    <button className="dish-like-float" aria-label="Like">
                      <IoHeartOutline />
                    </button>
                    <span className="dish-views">
                      <MdOutlineRemoveRedEye />
                      {formatCount(dish.productViews)}
                    </span>
                  </div>
                </div>

                <div className="dish-title">
                  <img className="dish-avatar" src={dish.productImage} alt="" />
                  <h3 className="dish-name">{dish.productName}</h3>
                </div>

                <div className="dish-meta">
                  <button className="dish-like" aria-label="Like">
                    <IoHeartOutline />
                    <span>{formatCount(dish.productLikes)}</span>
                  </button>
                  <span className="dish-dot" />
                  <span className="dish-meta-views">
                    <MdOutlineRemoveRedEye />
                    {formatCount(dish.productViews)}
                  </span>
                </div>

                <button className="dish-cart" aria-label="Add to basket">
                  <MdAddShoppingCart />
                  <span>Add to basket</span>
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}
