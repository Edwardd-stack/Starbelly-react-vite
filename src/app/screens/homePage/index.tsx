import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { Dispatch } from "@reduxjs/toolkit";
import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import NewDishes from "./NewDishes";
import Promotions from "./Promotions";
import ActiveUsers from "./ActiveUsers";
import WhyUs from "./WhyUs";
import MobileApp from "./MobileApp";
import { setNewDishes, setPopularDishes, setTopUsers } from "./slice";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { ProductCollection, ProductOrder } from "../../../lib/enums/product.enum";
import type { Product } from "../../../lib/types/product";
import type { Member } from "../../../lib/types/member";
import type { CartItem } from "../../../lib/types/search";
import "../../../css/home.css";

/** REDUX SLICE **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularDishes: (data: Product[]) => dispatch(setPopularDishes(data)),
  setNewDishes: (data: Product[]) => dispatch(setNewDishes(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
});

interface HomePageProps {
  onAdd: (item: CartItem) => void;
}

export default function HomePage({ onAdd }: HomePageProps) {
  const { setPopularDishes, setNewDishes, setTopUsers } = actionDispatch(useDispatch());

  useEffect(() => {
    const productService = new ProductService();

    productService
      // Bosh sahifadagi "Most popular dishes": faqat asosiy taomlar, like soni bo'yicha.
      // Boshqa toifani ko'rsatish uchun productCollection'ni o'zgartiring (yoki olib tashlang).
      .getProducts({
        order: ProductOrder.LIKES,
        page: 1,
        limit: 8,
        productCollection: ProductCollection.MAIN_DISH,
      })
      .then((data) => setPopularDishes(data.list))
      .catch((err) => console.log(err));

    productService
      .getProducts({ order: ProductOrder.NEW, page: 1, limit: 4 })
      .then((data) => setNewDishes(data.list))
      .catch((err) => console.log(err));

    new MemberService()
      .getTopUsers()
      .then((data) => setTopUsers(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="homepage">
      <Statistics />
      <PopularDishes onAdd={onAdd} />
      <NewDishes />
      <Promotions />
      <ActiveUsers />
      <WhyUs />
      <MobileApp />
    </div>
  );
}
