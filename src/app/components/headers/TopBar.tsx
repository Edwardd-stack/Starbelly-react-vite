import { useState, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { Box, Button, ClickAwayListener, Container, Grow, MenuItem, MenuList, Paper, Popper, Stack } from "@mui/material";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { MdKeyboardArrowDown, MdLogout, MdPersonOutline, MdFavoriteBorder, MdChevronRight, MdOutlinePrivacyTip } from "react-icons/md";
import { PiStarFourFill } from "react-icons/pi";
import { LuMenu } from "react-icons/lu";
import Basket from "./Basket";
import MobileMenu from "./MobileMenu";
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
  const [mobileOpen, setMobileOpen] = useState(false);

  const avatar = authMember?.memberImage
    ? imageUrl(authMember.memberImage)
    : "/icons/default-user.svg";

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

            {/* Telefon/planshet: hamburger tugma */}
            <button className="burger-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <LuMenu />
            </button>

            {!authMember ? (
              <Stack direction="row" spacing={1} className="auth-btns">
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
                  className={`user-chip ${anchorEl ? "open" : ""}`}
                  onClick={(e: MouseEvent<HTMLButtonElement>) =>
                    setAnchorEl(anchorEl ? null : e.currentTarget)
                  }
                  aria-haspopup="true"
                  aria-expanded={Boolean(anchorEl)}
                >
                  <img className="user-img" src={avatar} alt={authMember.memberNick} />
                  <span className="user-info">
                    <b className="user-nick">{authMember.memberNick}</b>
                    <span className="user-points">
                      {(authMember.memberPoints ?? 0).toLocaleString()} P
                    </span>
                  </span>
                  <MdKeyboardArrowDown className={`user-arrow ${anchorEl ? "open" : ""}`} />
                </button>

                {/* Popper: orqa fon (backdrop) yo'q — chip ustida kursor pointer bo'lib qoladi */}
                <Popper
                  open={Boolean(anchorEl)}
                  anchorEl={anchorEl}
                  placement="bottom-end"
                  transition
                  className="user-popper"
        modifiers={[{ name: "preventOverflow", options: { padding: 12 } }]}
                >
                  {({ TransitionProps }) => (
                    <Grow {...TransitionProps} style={{ transformOrigin: "right top" }}>
                      <Paper className="user-menu">
                        <ClickAwayListener
                          onClickAway={(e) => {
                            if (anchorEl?.contains(e.target as Node)) return;
                            setAnchorEl(null);
                          }}
                        >
                          <div>
                            <div className="user-menu-head">
                              <img src={avatar} alt="" />
                              <div>
                                <b>{authMember.memberNick}</b>
                                <span className="user-menu-points">
                                  <PiStarFourFill /> {(authMember.memberPoints ?? 0).toLocaleString()}{" "}
                                  {t("nav.points")}
                                </span>
                              </div>
                            </div>
                            <MenuList autoFocusItem={false}>
                              <MenuItem onClick={() => go("/user-page")}>
                                <span className="user-menu-icon"><MdPersonOutline /></span>
                                {t("nav.myPage")}
                                <MdChevronRight className="user-menu-go" />
                              </MenuItem>
                              <MenuItem onClick={() => go("/favourites")}>
                                <span className="user-menu-icon"><MdFavoriteBorder /></span>
                                {t("nav.favourites")}
                                <MdChevronRight className="user-menu-go" />
                              </MenuItem>
                              <MenuItem onClick={() => go("/privacy")}>
                                <span className="user-menu-icon"><MdOutlinePrivacyTip /></span>
                                {t("nav.privacy")}
                                <MdChevronRight className="user-menu-go" />
                              </MenuItem>
                              <MenuItem
                                className="user-menu-logout"
                                onClick={() => {
                                  setAnchorEl(null);
                                  handleLogoutRequest();
                                }}
                              >
                                <span className="user-menu-icon"><MdLogout /></span>
                                {t("nav.logout")}
                              </MenuItem>
                            </MenuList>
                          </div>
                        </ClickAwayListener>
                      </Paper>
                    </Grow>
                  )}
                </Popper>
              </>
            )}
          </Stack>
        </Stack>
      </Container>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        setSignupOpen={setSignupOpen}
        setLoginOpen={setLoginOpen}
        handleLogoutRequest={handleLogoutRequest}
      />
    </header>
  );
}
