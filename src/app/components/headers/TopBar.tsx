import { Box, Button, Container, Stack } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import Basket from "./Basket";
import useScrolled from "../../hooks/useScrolled";
import "../../../css/topBar.css";

export default function TopBar() {
  const authMember = null;
  const isScrolled = useScrolled();

  return (
    <>
      <header className={`top-bar ${isScrolled ? "scrolled" : ""}`}>
        <Container>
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

              <Basket />

              {!authMember ? (
                <Button variant="contained" className="login-btn">
                  Login
                </Button>
              ) : (
                <img
                  className="user-img"
                  src="/icons/default-user.svg"
                  alt="user"
                  aria-haspopup="true"
                />
              )}
            </Stack>
          </Stack>
        </Container>
      </header>

      {/* fixed menyu joy egallamaydi, shuning uchun uning o'rnini band qilamiz */}
      <div className="top-bar-spacer" />
    </>
  );
}
