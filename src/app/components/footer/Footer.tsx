import { Container } from "@mui/material";
import { Link } from "react-router-dom";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

const FOOTER_PAGES = [
  { label: "Home", path: "/" },
  { label: "Menu", path: "/menu" },
  { label: "Orders", path: "/orders" },
  { label: "Help", path: "/help" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-info">
        <Container>
          <div className="footer-cols">
            <div className="footer-col footer-brand">
              <Link to="/" className="footer-logo">
                <img src="/icons/logo.svg" alt="Starbelly logo" />
              </Link>
              <p>Fresh food, fast delivery and a cozy place to eat in the heart of the city.</p>
              <div className="footer-social">
                <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                <a href="#" aria-label="Instagram"><FaInstagram /></a>
                <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                <a href="#" aria-label="YouTube"><FaYoutube /></a>
              </div>
            </div>

            <div className="footer-col">
              <h5>Pages</h5>
              {FOOTER_PAGES.map((page) => (
                <Link key={page.path} to={page.path}>
                  {page.label}
                </Link>
              ))}
            </div>

            <div className="footer-col">
              <h5>Contact</h5>
              <span>Seoul, Gangnam-gu</span>
              <a href="tel:+821012345678">+82 10 1234 5678</a>
              <a href="mailto:hello@starbelly.com">hello@starbelly.com</a>
            </div>

            <div className="footer-col">
              <h5>Opening hours</h5>
              <span>Mon–Fri: 10:00–22:00</span>
              <span>Sat–Sun: 11:00–23:00</span>
            </div>
          </div>

          <p className="footer-copyright">
            © {new Date().getFullYear()} Starbelly. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
