import { Box, Button, Container, Stack } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import FloatingDishes from "./FloatingDishes";
import Basket from "./Basket";

export default function HomeNavbar() {
  const authMember = null;

  return (
    <div className="home-navbar">
      <div className="hero-bg" />
      <Container className="navbar-container">
        <Stack className="menu">
          <Box>
            <Link to="/">
              <img
                className="brand-logo"
                src="/icons/logo.svg"
                alt="Starbelly-logo"
              />
            </Link>
          </Box>
          <Stack className="nav-links">
            <Box className="hover-line">
              <NavLink to="/">Home</NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/products">Products</NavLink>
            </Box>
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/orders">Orders</NavLink>
              </Box>
            ) : null}
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/user-page">My Page</NavLink>
              </Box>
            ) : null}
            <Box className="hover-line">
              <NavLink to="/help">Help</NavLink>
            </Box>

            {/* BASKET */}
            <Basket />

            {!authMember ? (
              <Box>
                <Button variant="contained" className="login-btn">
                  Login
                </Button>
              </Box>
            ) : (
              <img
                className="user-img"
                src={"/icons/default-user.svg"}
                alt="user-image"
                aria-haspopup={"true"}
              />
            )}
          </Stack>
        </Stack>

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
