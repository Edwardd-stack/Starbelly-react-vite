import { useTranslation } from "react-i18next";
import { Container } from "@mui/material";
import { Link } from "react-router-dom";
import { LuArrowRight, LuClock, LuMail, LuMapPin, LuNavigation, LuPhone } from "react-icons/lu";
import { RESTAURANT } from "../../../lib/data/restaurant";
import KakaoMap from "../../components/kakaoMap";
import "../../../css/contact.css";

export default function ContactPage() {
  const { t } = useTranslation();
  const phoneHref = `tel:${RESTAURANT.phone.replace(/\s/g, "")}`;
  const directions = `https://map.kakao.com/link/to/${RESTAURANT.name},${RESTAURANT.lat},${RESTAURANT.lng}`;

  const cards = [
    { icon: LuMapPin, title: t("contact.visit"), text: RESTAURANT.address, href: directions, external: true },
    { icon: LuPhone, title: t("contact.call"), text: RESTAURANT.phone, href: phoneHref },
    { icon: LuMail, title: t("contact.email"), text: RESTAURANT.email, href: `mailto:${RESTAURANT.email}` },
  ];

  return (
    <section className="contact-page">
      <Container>
        <div className="contact-cards">
          {cards.map(({ icon: Icon, title, text, href, external }) => (
            <a
              key={title}
              className="contact-tile"
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <span className="contact-tile-icon">
                <Icon />
              </span>
              <span className="contact-tile-body">
                <b>{title}</b>
                <span>{text}</span>
              </span>
              <LuArrowRight className="contact-tile-arrow" />
            </a>
          ))}
        </div>

        <div className="contact-map-wrap">
          <KakaoMap lat={RESTAURANT.lat} lng={RESTAURANT.lng} name={RESTAURANT.name} />

          <aside className="contact-panel">
            <span className="contact-kicker">Starbelly · Centum City</span>
            <h3>{t("contact.title")}</h3>
            <p>{t("contact.desc")}</p>

            <div className="contact-hours">
              <LuClock />
              <div>
                <span>{t("help.weekdays")}</span>
                <b>10:00 – 22:00</b>
              </div>
              <div>
                <span>{t("help.weekend")}</span>
                <b>11:00 – 23:00</b>
              </div>
            </div>

            <div className="contact-actions">
              <Link to="/reservation" className="contact-btn primary">
                {t("contact.book")}
              </Link>
              <a className="contact-btn" href={directions} target="_blank" rel="noreferrer">
                <LuNavigation /> {t("contact.directions")}
              </a>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
