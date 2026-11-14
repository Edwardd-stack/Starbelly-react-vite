import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { LuArrowUpRight, LuClock, LuMail, LuMapPin, LuPhone, LuShieldCheck } from "react-icons/lu";
import { RESTAURANT } from "../../../lib/data/restaurant";

const FOOTER_PAGES = [
  { label: "nav.home", path: "/" },
  { label: "nav.menu", path: "/menu" },
  { label: "nav.reservation", path: "/reservation" },
  { label: "nav.help", path: "/help" },
  { label: "nav.contact", path: "/contact" },
];

const SOCIALS = [
  { label: "Instagram", icon: FaInstagram },
  { label: "Facebook", icon: FaFacebookF },
  { label: "YouTube", icon: FaYoutube },
  { label: "LinkedIn", icon: FaLinkedinIn },
];

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <Container>
        {/* Yuqori CTA: footer ustiga chiqib turgan sariq karta */}
        <div className="footer-cta">
          <div>
            <span className="footer-cta-kicker">{t("footer.ctaKicker")}</span>
            <h3>{t("footer.ctaTitle")}</h3>
          </div>
          <div className="footer-cta-actions">
            <Link to="/menu" className="footer-cta-btn dark">
              {t("footer.ctaMenu")} <LuArrowUpRight />
            </Link>
            <Link to="/reservation" className="footer-cta-btn">
              {t("footer.ctaBook")}
            </Link>
          </div>
        </div>
      </Container>

      <div className="footer-main">
        <Container>
          <div className="footer-cols">
            <div className="footer-col footer-brand">
              <Link to="/" className="footer-logo">
                <img src="/icons/logo.svg" alt="Starbelly logo" />
              </Link>
              <p>{t("footer.desc")}</p>
              <div className="footer-social">
                {SOCIALS.map(({ label, icon: Icon }) => (
                  <a key={label} href="#" aria-label={label}>
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-col footer-pages">
              <h5>{t("footer.pages")}</h5>
              {FOOTER_PAGES.map((page) => (
                <Link key={page.path} to={page.path} className="footer-link">
                  {t(page.label)}
                </Link>
              ))}
            </div>

            <div className="footer-col footer-contact">
              <h5>{t("footer.contact")}</h5>
              <Link to="/contact" className="footer-line">
                <LuMapPin /> {RESTAURANT.address}
              </Link>
              <a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`} className="footer-line">
                <LuPhone /> {RESTAURANT.phone}
              </a>
              <a href={`mailto:${RESTAURANT.email}`} className="footer-line">
                <LuMail /> {RESTAURANT.email}
              </a>
              <Link to="/privacy" className="footer-line">
                <LuShieldCheck /> {t("nav.privacy")}
              </Link>
            </div>

            <div className="footer-col">
              <h5>{t("footer.hours")}</h5>
              <div className="footer-hours">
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
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} Starbelly. {t("footer.rights")}
            </p>
            <p>{t("footer.made")}</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
