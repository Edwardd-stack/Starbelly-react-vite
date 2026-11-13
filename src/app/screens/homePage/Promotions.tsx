import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

// Vaqtincha ma'lumot. Kelajakda backend'dagi "promotions" jadvalidan keladi
interface Promotion {
  _id: string;
  theme: "yellow" | "dark";
  tag: string;
  title: string; // katta sarlavha: "-50%" yoki "For free!"
  subtitle: string;
  note: string;
  image: string;
  link: string;
}

const PROMOTIONS: Promotion[] = [
  {
    _id: "p1",
    theme: "yellow",
    tag: "promo.tag1",
    title: "-50%",
    subtitle: "promo.sub1",
    note: "promo.note1",
    image: "/img/smoky-burger.webp",
    link: "/menu",
  },
  {
    _id: "p2",
    theme: "dark",
    tag: "promo.tag2",
    title: "promo.title2",
    subtitle: "promo.sub2",
    note: "promo.note2",
    image: "/img/veggie-bowl.webp",
    link: "/menu",
  },
];

export default function Promotions() {
  const { t } = useTranslation();
  return (
    <section className="promotions-frame">
      <Container>
        <div className="promo-grid">
          {PROMOTIONS.map((promo) => (
            <Link
              to={promo.link}
              key={promo._id}
              className={`promo-banner promo-${promo.theme}`}
            >
              <div className="promo-text">
                <span className="promo-tag">{t(promo.tag)}</span>
                <h3 className="promo-title">{promo.title.startsWith("promo.") ? t(promo.title) : promo.title}</h3>
                <p className="promo-subtitle">{t(promo.subtitle)}</p>
                <p className="promo-note">{t(promo.note)}</p>
                <span className="promo-btn">{t("home.getIt")}</span>
              </div>
              <img className="promo-img" src={promo.image} alt={t(promo.subtitle)} />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
