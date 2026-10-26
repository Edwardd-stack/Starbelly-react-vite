import { Container } from "@mui/material";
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
    tag: "Limited offer",
    title: "-50%",
    subtitle: "Discount for all burgers!",
    note: "*Every Monday & Tuesday",
    image: "/img/smoky-burger.webp",
    link: "/menu",
  },
  {
    _id: "p2",
    theme: "dark",
    tag: "Only this week",
    title: "For free!",
    subtitle: "Order any bowl and get a drink as a gift*",
    note: "*For orders over $20",
    image: "/img/veggie-bowl.webp",
    link: "/menu",
  },
];

export default function Promotions() {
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
                <span className="promo-tag">{promo.tag}</span>
                <h3 className="promo-title">{promo.title}</h3>
                <p className="promo-subtitle">{promo.subtitle}</p>
                <p className="promo-note">{promo.note}</p>
                <span className="promo-btn">Get it now</span>
              </div>
              <img className="promo-img" src={promo.image} alt={promo.subtitle} />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
