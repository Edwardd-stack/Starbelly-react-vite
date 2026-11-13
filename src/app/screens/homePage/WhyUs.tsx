import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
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

// title/text — tarjima kalitlari (why.t1 / why.d1 ...)
const FEATURES: Feature[] = [
  { icon: PiTruckLight, title: "why.t1", text: "why.d1" },
  { icon: PiLeafLight, title: "why.t2", text: "why.d2" },
  { icon: PiChefHatLight, title: "why.t3", text: "why.d3" },
  { icon: PiDeviceMobileLight, title: "why.t4", text: "why.d4" },
];

export default function WhyUs() {
  const { t } = useTranslation();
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
          <p className="why-kicker">{t("home.whyKicker")}</p>
          <h2 className="why-title">{t("home.whyTitle")}</h2>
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
              <h4>{t(title)}</h4>
              <p>{t(text)}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
