import { useState, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { Box, Button, Container, Menu, MenuItem, Stack } from "@mui/material";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { MdKeyboardArrowDown, MdLogout, MdPersonOutline, MdReceiptLong } from "react-icons/md";
import Basket from "./Basket";
import { useGlobals } from "../../hooks/useGlobals";
import { imageUrl } from "../../../lib/config";
import type { NavbarProps } from "../../../lib/types/common";
import "../../../css/topBar.css";

export default function TopBar(props: NavbarProps) {
  const { setSignupOpen, setLoginOpen, handleLogoutRequest, basket } = props;
  const { authMember } = useGlobals();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const go = (path: string) => {
    setAnchorEl(null);
    navigate(path);
  };

  return (
    <header className="top-bar">
      <Container>
        <Stack className="menu">
          <Box>
            <Link to="/">
              <img className="brand-logo" src="/icons/logo.svg" alt="Starbelly-logo" />
            </Link>
          </Box>

          <Stack className="nav-links">
            <Box className="hover-line">
              <NavLink to="/" end>
                {t("nav.home")}
              </NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/menu">{t("nav.menu")}</NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/reservation">{t("nav.reservation")}</NavLink>
            </Box>
            {authMember && (
              <Box className="hover-line">
                <NavLink to="/orders">{t("nav.orders")}</NavLink>
              </Box>
            )}
            <Box className="hover-line">
              <NavLink to="/help">{t("nav.help")}</NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/contact">{t("nav.contact")}</NavLink>
            </Box>

            <Box className="lang-switch" role="group" aria-label="Language">
              {(["en", "ko"] as const).map((lng) => (
                <button
                  key={lng}
                  className={i18n.resolvedLanguage === lng ? "active" : ""}
                  onClick={() => i18n.changeLanguage(lng)}
                >
                  {lng === "en" ? "EN" : "한"}
                </button>
              ))}
            </Box>

            <Basket {...basket} setLoginOpen={setLoginOpen} />

            {!authMember ? (
              <Stack direction="row" spacing={1}>
                <Button variant="text" className="signup-link" onClick={() => setSignupOpen(true)}>
                  {t("nav.signup")}
                </Button>
                <Button variant="contained" className="login-btn" onClick={() => setLoginOpen(true)}>
                  {t("nav.login")}
                </Button>
              </Stack>
            ) : (
              <>
                <button
                  className="user-chip"
                  onClick={(e: MouseEvent<HTMLButtonElement>) => setAnchorEl(e.currentTarget)}
                  aria-haspopup="true"
                >
                  <img
                    className="user-img"
                    src={authMember.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg"}
                    alt={authMember.memberNick}
                  />
                  <span className="user-info">
                    <b className="user-nick">{authMember.memberNick}</b>
                    <span className="user-points">
                      {(authMember.memberPoints ?? 0).toLocaleString()} P
                    </span>
                  </span>
                  <MdKeyboardArrowDown className={`user-arrow ${anchorEl ? "open" : ""}`} />
                </button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={() => setAnchorEl(null)}
                  transformOrigin={{ horizontal: "right", vertical: "top" }}
                  anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                  slotProps={{ paper: { className: "user-menu" } }}
                >
                  <div className="user-menu-head">
                    <b>{authMember.memberNick}</b>
                    <span>
                      {authMember.memberPoints ?? 0} {t("nav.points")}
                    </span>
                  </div>
                  <MenuItem onClick={() => go("/user-page")}>
                    <MdPersonOutline /> {t("nav.myPage")}
                  </MenuItem>
                  <MenuItem onClick={() => go("/orders")}>
                    <MdReceiptLong /> {t("nav.orders")}
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setAnchorEl(null);
                      handleLogoutRequest();
                    }}
                  >
                    <MdLogout /> {t("nav.logout")}
                  </MenuItem>
                </Menu>
              </>
            )}
          </Stack>
        </Stack>
      </Container>
    </header>
  );
}
