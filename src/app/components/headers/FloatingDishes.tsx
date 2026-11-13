import { PiPizzaLight, PiCakeLight, PiHamburgerLight } from "react-icons/pi";
import "../../../css/floatingDishes.css";

const DISHES = [
  { src: "/img/header-img-1.webp", alt: "Salmon poke bowl" },
  { src: "/img/header-img-2.webp", alt: "Teriyaki chicken bowl" },
  { src: "/img/header-img-3.webp", alt: "Shrimp noodle bowl" },
];

export default function FloatingDishes() {
  return (
    <div className="fd-wrap">
      <div className="fd-illustration">
        {DISHES.map((dish, i) => (
          <img
            key={dish.src}
            src={dish.src}
            alt={dish.alt}
            className={`fd-food fd-food-${i + 1}`}
          />
        ))}

        <div className="fd-dialog fd-dialog-1">
          <span>😋</span> Om-nom-nom...
        </div>
        <div className="fd-dialog fd-dialog-2">
          <span>🥰</span> Sooooo delicious!
        </div>

        <div className="fd-circle fd-ring fd-circle-1" />
        <div className="fd-circle fd-dot fd-circle-2" />
        <div className="fd-circle fd-dot fd-circle-3" />
        <div className="fd-circle fd-dot fd-circle-4" />
        <div className="fd-circle fd-ring fd-circle-5" />

        <PiPizzaLight className="fd-icon fd-icon-1" />
        <PiCakeLight className="fd-icon fd-icon-2" />
        <PiHamburgerLight className="fd-icon fd-icon-3" />
      </div>
    </div>
  );
}
