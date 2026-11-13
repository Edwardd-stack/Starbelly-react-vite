import { Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

const FOOTER_PAGES = [
  { label: "nav.home", path: "/" },
  { label: "nav.menu", path: "/menu" },
  { label: "nav.reservation", path: "/reservation" },
  { label: "nav.orders", path: "/orders" },
  { label: "nav.help", path: "/help" },
];

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="footer-info">
        <Container>
          <div className="footer-cols">
            <div className="footer-col footer-brand">
              <Link to="/" className="footer-logo">
                <img src="/icons/logo.svg" alt="Starbelly logo" />
              </Link>
              <p>{t("footer.desc")}</p>
              <div className="footer-social">
                <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                <a href="#" aria-label="Instagram"><FaInstagram /></a>
                <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                <a href="#" aria-label="YouTube"><FaYoutube /></a>
              </div>
            </div>

            <div className="footer-col">
              <h5>{t("footer.pages")}</h5>
              {FOOTER_PAGES.map((page) => (
                <Link key={page.path} to={page.path}>
                  {t(page.label)}
                </Link>
              ))}
            </div>

            <div className="footer-col">
              <h5>{t("footer.contact")}</h5>
              <span>396 Gangnam-daero, Seoul</span>
              <a href="tel:+821012345678">+82 10 1234 5678</a>
              <a href="mailto:hello@starbelly.com">hello@starbelly.com</a>
            </div>

            <div className="footer-col">
              <h5>{t("footer.hours")}</h5>
              <span>Mon–Fri: 10:00–22:00</span>
              <span>Sat–Sun: 11:00–23:00</span>
            </div>
          </div>

          <p className="footer-copyright">
            © {new Date().getFullYear()} Starbelly. {t("footer.rights")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
