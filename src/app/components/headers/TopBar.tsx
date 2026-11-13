import { useState, type MouseEvent } from "react";
import { Box, Button, Container, Menu, MenuItem, Stack } from "@mui/material";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { MdLogout, MdPersonOutline, MdReceiptLong } from "react-icons/md";
import Basket from "./Basket";
import { useGlobals } from "../../hooks/useGlobals";
import { imageUrl } from "../../../lib/config";
import type { NavbarProps } from "../../../lib/types/common";
import "../../../css/topBar.css";

export default function TopBar(props: NavbarProps) {
  const { setSignupOpen, setLoginOpen, handleLogoutRequest, basket } = props;
  const { authMember } = useGlobals();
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
                Home
              </NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/menu">Menu</NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/reservation">Reservation</NavLink>
            </Box>
            {authMember && (
              <Box className="hover-line">
                <NavLink to="/orders">Orders</NavLink>
              </Box>
            )}
            <Box className="hover-line">
              <NavLink to="/help">Help</NavLink>
            </Box>

            <Basket {...basket} setLoginOpen={setLoginOpen} />

            {!authMember ? (
              <Stack direction="row" spacing={1}>
                <Button variant="text" className="signup-link" onClick={() => setSignupOpen(true)}>
                  Sign up
                </Button>
                <Button variant="contained" className="login-btn" onClick={() => setLoginOpen(true)}>
                  Login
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
                  <span className="user-points">{authMember.memberPoints ?? 0} P</span>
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
                    <span>{authMember.memberPoints ?? 0} points</span>
                  </div>
                  <MenuItem onClick={() => go("/user-page")}>
                    <MdPersonOutline /> My Page
                  </MenuItem>
                  <MenuItem onClick={() => go("/orders")}>
                    <MdReceiptLong /> Orders
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setAnchorEl(null);
                      handleLogoutRequest();
                    }}
                  >
                    <MdLogout /> Logout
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
