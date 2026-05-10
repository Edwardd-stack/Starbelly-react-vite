import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import React from "react";

export default function OtherNavbar() {
  const authMember = null;
  return (
    <React.Fragment>
      <div className="other-navbar">
        <Container className="navbar-container">
          <Stack className="menu">
            <Box>
              <NavLink to="/">
                <img
                  className="brand-logo"
                  src="/icons/logo.svg"
                  alt="Starbelly-logo"
                />
              </NavLink>
            </Box>
            <Stack className="nav-links">
              <Box className="hover-line">
                <NavLink to="/">Home</NavLink>
              </Box>
              <Box className="hover-line">
                <NavLink to="/products" activeClassName="underline">
                  Products
                </NavLink>
              </Box>
              {authMember ? (
                <Box className="hover-line">
                  <NavLink to="/orders" activeClassName="underline">
                    Orders
                  </NavLink>
                </Box>
              ) : null}
              {authMember ? (
                <Box className="hover-line">
                  <NavLink to="/user-page" activeClassName="underline">
                    My Page
                  </NavLink>
                </Box>
              ) : null}
              <Box className="hover-line">
                <NavLink to="/help" activeClassName="underline">
                  Help
                </NavLink>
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
        </Container>
      </div>

      <div className="other-navbar-detail">
        <Container className="detail-container">
          <Stack className="detail-wrapper">
            <Box className="detail-wrapper-txt">About us.</Box>
            <Box className="detail-wrapper-btn">
              <NavLink to="/">Home</NavLink>
              <p>About us</p>
            </Box>
          </Stack>
        </Container>
      </div>
    </React.Fragment>
  );
}
