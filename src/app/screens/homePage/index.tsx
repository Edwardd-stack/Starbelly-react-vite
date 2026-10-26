import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import NewDishes from "./NewDishes";
import Promotions from "./Promotions";
import ActiveUsers from "./ActiveUsers";
import WhyUs from "./WhyUs";
import MobileApp from "./MobileApp";
import "../../../css/home.css";

export default function HomePage() {
  return (
    <div className="homepage">
      <Statistics />
      <PopularDishes />
      <NewDishes />
      <Promotions />
      <ActiveUsers />
      <WhyUs />
      <MobileApp />
    </div>
  );
}
