import { useTranslation } from "react-i18next";
import { Drawer } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import {
  LuCalendarCheck,
  LuChevronRight,
  LuCircleHelp,
  LuHeart,
  LuHouse,
  LuLogOut,
  LuMapPin,
  LuReceiptText,
  LuShieldCheck,
  LuUser,
  LuUtensils,
  LuX,
} from "react-icons/lu";
import { PiStarFourFill } from "react-icons/pi";
import { useGlobals } from "../../hooks/useGlobals";
import { imageUrl } from "../../../lib/config";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  setSignupOpen: (open: boolean) => void;
  setLoginOpen: (open: boolean) => void;
  handleLogoutRequest: () => void;
}

/** Telefon va planshet uchun o'ng tomondan ochiladigan menyu */
export default function MobileMenu(props: MobileMenuProps) {
  const { open, onClose, setSignupOpen, setLoginOpen, handleLogoutRequest } = props;
  const { authMember } = useGlobals();
  const { t, i18n } = useTranslation();

  const links = [
    { to: "/", label: "nav.home", icon: LuHouse, end: true },
    { to: "/menu", label: "nav.menu", icon: LuUtensils },
    { to: "/reservation", label: "nav.reservation", icon: LuCalendarCheck },
    ...(authMember
      ? [
          { to: "/orders", label: "nav.orders", icon: LuReceiptText },
          { to: "/favourites", label: "nav.favourites", icon: LuHeart },
        ]
      : []),
    { to: "/help", label: "nav.help", icon: LuCircleHelp },
    { to: "/contact", label: "nav.contact", icon: LuMapPin },
  ];

  const openAuth = (fn: (open: boolean) => void) => {
    onClose();
    fn(true);
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{ paper: { className: "mobile-menu" } }}
    >
      <div className="mm-head">
        <Link to="/" onClick={onClose}>
          <img src="/icons/logo.svg" alt="Starbelly" className="mm-logo" />
        </Link>
        <button className="mm-close" onClick={onClose} aria-label="Close menu">
          <LuX />
        </button>
      </div>

      {authMember && (
        <Link to="/user-page" className="mm-user" onClick={onClose}>
          <img
            src={authMember.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg"}
            alt=""
          />
          <div>
            <b>{authMember.memberNick}</b>
            <span>
              <PiStarFourFill /> {(authMember.memberPoints ?? 0).toLocaleString()} {t("nav.points")}
            </span>
          </div>
          <LuChevronRight className="mm-go" />
        </Link>
      )}

      <nav className="mm-links">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} onClick={onClose}>
            <span className="mm-icon">
              <Icon />
            </span>
            {t(label)}
          </NavLink>
        ))}
        {authMember && (
          <NavLink to="/user-page" onClick={onClose}>
            <span className="mm-icon">
              <LuUser />
            </span>
            {t("nav.myPage")}
          </NavLink>
        )}
        <NavLink to="/privacy" onClick={onClose}>
          <span className="mm-icon">
            <LuShieldCheck />
          </span>
          {t("nav.privacy")}
        </NavLink>
      </nav>

      <div className="mm-foot">
        <div className="mm-lang" role="group" aria-label="Language">
          {(["en", "ko"] as const).map((lng) => (
            <button
              key={lng}
              className={i18n.resolvedLanguage === lng ? "active" : ""}
              onClick={() => i18n.changeLanguage(lng)}
            >
              {lng === "en" ? "English" : "한국어"}
            </button>
          ))}
        </div>

        {!authMember ? (
          <div className="mm-auth">
            <button className="mm-btn" onClick={() => openAuth(setSignupOpen)}>
              {t("nav.signup")}
            </button>
            <button className="mm-btn primary" onClick={() => openAuth(setLoginOpen)}>
              {t("nav.login")}
            </button>
          </div>
        ) : (
          <button
            className="mm-btn logout"
            onClick={() => {
              onClose();
              handleLogoutRequest();
            }}
          >
            <LuLogOut /> {t("nav.logout")}
          </button>
        )}
      </div>
    </Drawer>
  );
}
