import { Container } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { LuChevronRight, LuUtensils } from "react-icons/lu";
import "../../../css/pageBanner.css";

const PAGES: Record<string, { title: string; kicker: string }> = {
  menu: { title: "Our Menu", kicker: "Taste the season" },
  orders: { title: "My Orders", kicker: "Track every bite" },
  "user-page": { title: "My Page", kicker: "Your Starbelly" },
  help: { title: "Help Center", kicker: "We are here for you" },
  reservation: { title: "Book a Table", kicker: "Save your seat" },
  payment: { title: "Payment", kicker: "Almost there" },
};

/** Ichki sahifalar sarlavhasi: URL'ning birinchi qismidan olinadi */
export default function PageBanner() {
  const { pathname } = useLocation();
  const key = pathname.split("/")[1];
  const page = PAGES[key] ?? { title: "Starbelly", kicker: "Welcome" };
  const isDetail = key === "menu" && pathname.split("/").length > 2;

  return (
    <section className="page-banner">
      <div className="banner-deco banner-deco-1" />
      <div className="banner-deco banner-deco-2" />
      <Container className="banner-inner">
        <span className="banner-kicker">
          <LuUtensils /> {page.kicker}
        </span>
        <h1 className="banner-title">{isDetail ? "Dish details" : page.title}</h1>
        <nav className="banner-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <LuChevronRight />
          {isDetail ? (
            <>
              <Link to="/menu">{page.title}</Link>
              <LuChevronRight />
              <span>Details</span>
            </>
          ) : (
            <span>{page.title}</span>
          )}
        </nav>
      </Container>
    </section>
  );
}
