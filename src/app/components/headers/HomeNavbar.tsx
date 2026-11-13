import { Box, Button, Container, Stack } from "@mui/material";
import FloatingDishes from "./FloatingDishes";
import TopBar from "./TopBar";
import { useGlobals } from "../../hooks/useGlobals";
import type { NavbarProps } from "../../../lib/types/common";

export default function HomeNavbar(props: NavbarProps) {
  const { authMember } = useGlobals();

  return (
    <div className="home-navbar">
      <div className="hero-bg" />
      <TopBar {...props} />
      <Container className="navbar-container">
        <Stack className="header-frame">
          <Stack className="header-detail">
            <Box className="header-premain-txt">Hi, new friend!</Box>
            <Box className="header-main-txt">
              We do not cook, we create your emotions!
            </Box>
            <Box className="header-desc-txt">
              Let no one ever ask for forgiveness for choosing the right thing
              to achieve.
            </Box>
            <Box className="header-signup">
              {!authMember ? (
                <Button
                  variant="contained"
                  className="header-signup-btn"
                  onClick={() => props.setSignupOpen(true)}
                >
                  Sign up
                </Button>
              ) : (
                <Button variant="contained" className="header-welcome-btn" href="/menu">
                  Hi, {authMember.memberNick}! See today&apos;s menu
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
