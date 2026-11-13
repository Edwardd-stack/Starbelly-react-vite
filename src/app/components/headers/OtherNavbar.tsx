import { Box, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";

import React from "react";
import TopBar from "./TopBar";

import type { NavbarProps } from "../../../lib/types/common";

export default function OtherNavbar(props: NavbarProps) {
  return (
    <React.Fragment>
      <TopBar {...props} />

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
