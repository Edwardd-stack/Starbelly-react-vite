import { Container } from "@mui/material";
import type { IconType } from "react-icons";
import { LuUtensils } from "react-icons/lu";
import {
  PiTruckLight,
  PiLeafLight,
  PiChefHatLight,
  PiDeviceMobileLight,
} from "react-icons/pi";
import Divider from "../../components/divider";

// Statik kontent: backend kerak emas, shu yerda qoladi
interface Feature {
  icon: IconType;
  title: string;
  text: string;
}

const FEATURES: Feature[] = [
  { icon: PiTruckLight, title: "Fast delivery", text: "Hot meals at your door in 30 minutes or less." },
  { icon: PiLeafLight, title: "Fresh ingredients", text: "Local farm produce delivered to our kitchen every morning." },
  { icon: PiChefHatLight, title: "Professional chefs", text: "Experienced cooks who put care into every single plate." },
  { icon: PiDeviceMobileLight, title: "Easy ordering", text: "Choose, add to basket and pay in just a few clicks." },
];

export default function WhyUs() {
  return (
    <section className="why-us-frame">
      <Container>
        <div className="why-intro">
          <div className="why-divider">
            <Divider width="70" height="2" bg="#f5c332" />
            <span className="why-divider-icon">
              <LuUtensils />
            </span>
            <Divider width="70" height="2" bg="#f5c332" />
          </div>
          <p className="why-kicker">Why Starbelly</p>
          <h2 className="why-title">We care about every detail</h2>
        </div>

        <div className="why-grid">
          {FEATURES.map(({ icon: Icon, title, text }, index) => (
            <div className="why-card" key={title}>
              <span className="why-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="why-icon">
                <Icon />
              </div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
