import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { LuChevronRight, LuUtensils } from "react-icons/lu";
import "../../../css/pageBanner.css";

const PAGES = ["menu", "orders", "user-page", "help", "reservation", "payment"];

/** Ichki sahifalar sarlavhasi: URL'ning birinchi qismidan olinadi */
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
          <Link to="/">{t("nav.home")}</Link>
          <LuChevronRight />
          {isDetail ? (
            <>
              <Link to="/menu">{page.title}</Link>
              <LuChevronRight />
              <span>{t("banner.detailsCrumb")}</span>
            </>
          ) : (
            <span>{page.title}</span>
          )}
        </nav>
      </Container>
    </section>
  );
}
