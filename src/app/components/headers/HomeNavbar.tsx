import { Box, Button, Container, Stack } from "@mui/material";
import FloatingDishes from "./FloatingDishes";
import TopBar from "./TopBar";

export default function HomeNavbar() {
  const authMember = null;

  return (
    <div className="home-navbar">
      <div className="hero-bg" />
      <TopBar />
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
                <Button variant="contained" className="header-signup-btn">
                  Sign up
                </Button>
              ) : (
                <Button variant="contained" className="header-welcome-btn">
                  Welcome to our Starbelly homepage!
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
