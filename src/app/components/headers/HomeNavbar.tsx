import { Box, Button, Container, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import FloatingDishes from "./FloatingDishes";
import TopBar from "./TopBar";
import { useGlobals } from "../../hooks/useGlobals";
import type { NavbarProps } from "../../../lib/types/common";

export default function HomeNavbar(props: NavbarProps) {
  const { authMember } = useGlobals();
  const { t } = useTranslation();

  return (
    <div className="home-navbar">
      <div className="hero-bg" />
      <TopBar {...props} />
      <Container className="navbar-container">
        <Stack className="header-frame">
          <Stack className="header-detail">
            <Box className="header-premain-txt">{t("hero.pre")}</Box>
            <Box className="header-main-txt">
              {t("hero.title")}
            </Box>
            <Box className="header-desc-txt">
              {t("hero.desc")}
            </Box>
            <Box className="header-signup">
              {!authMember ? (
                <Button
                  variant="contained"
                  className="header-signup-btn"
                  onClick={() => props.setSignupOpen(true)}
                >
                  {t("hero.signup")}
                </Button>
              ) : (
                <Button variant="contained" className="header-welcome-btn" href="/menu">
                  {t("hero.welcome", { nick: authMember.memberNick })}
                </Button>
              )}
            </Box>
          </Stack>
          <Stack className="header-img">
            <FloatingDishes />
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
