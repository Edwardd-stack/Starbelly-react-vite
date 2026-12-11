import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { LuChevronRight, LuHouse, LuUtensils } from "react-icons/lu";
import "../../../css/pageBanner.css";

const PAGES = ["menu", "orders", "favourites", "user-page", "help", "reservation", "payment", "contact", "privacy"];

/** Ichki sahifalar sarlavhasi: URL'ning birinchi qismidan olinadi */
/** Breadcrumb bo'laklari orasidagi ajratuvchi */
const Sep = () => (
  <span className="crumb-sep" aria-hidden="true">
    <LuChevronRight />
  </span>
);

export default function PageBanner() {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const key = pathname.split("/")[1];
  const page = PAGES.includes(key)
    ? { title: t(`banner.${key}`), kicker: t(`banner.${key}K`) }
    : { title: "Starbelly", kicker: "Welcome" };
  const isDetail = key === "menu" && pathname.split("/").length > 2;

  return (
    <section className="page-banner">
      <div className="banner-deco banner-deco-1" />
      <div className="banner-deco banner-deco-2" />
      <Container className="banner-inner">
        <span className="banner-kicker">
          <LuUtensils /> {page.kicker}
        </span>
        <h1 className="banner-title">{isDetail ? t("banner.details") : page.title}</h1>
        <nav className="banner-crumbs" aria-label="Breadcrumb">
          <Link to="/" className="crumb-home">
            <LuHouse /> {t("nav.home")}
          </Link>
          <Sep />
          {isDetail ? (
            <>
              <Link to="/menu">{page.title}</Link>
              <Sep />
              <span className="crumb-current">{t("banner.detailsCrumb")}</span>
            </>
          ) : (
            <span className="crumb-current">{page.title}</span>
          )}
        </nav>
      </Container>
    </section>
  );
}
