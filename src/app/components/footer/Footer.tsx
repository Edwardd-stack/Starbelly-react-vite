import { Box, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

const Footers = styled.div`
  width: 100%;
  height: 590px;
  display: flex;
  background: #f4f6f8;
  background-size: cover;
`;

export default function Footer() {
  return (
    <Footers className="footer">
      <Container className="footer-container">
        <Stack className="footer-frame">
          <Stack className="footer-detail">
            <Box className="footer-main-txt">Download our mobile app.</Box>
            <Box className="footer-desc-txt">
              Let no one ever ask for forgiveness for choosing the right thing
              to achieve.
            </Box>
            <Box className="footer-apps">
              <a className="footer-googleplay" href="https://www.google.com/">
                <img src="./img/googleplay-btn.svg" alt="google-play" />
              </a>
              <a className="footer-appstore" href="https://www.apple.com/">
                <img src="./img/appstore-btn.svg" alt="app-store" />
              </a>
            </Box>
          </Stack>
          <Stack className="footer-img">
            <Box className="phones">
              <img src="./img/phones.png" alt="phones" />
            </Box>
          </Stack>
        </Stack>

        <Stack
          style={{
            border: "1px solid #C5C8C9",
            width: "100%",
            opacity: "0.2",
          }}
          sx={{ mt: "30px" }}
        ></Stack>
        <Stack className="footer-copyright">
          <Box className="footer-logo">
            <NavLink to="/">
              <img
                className="footer-brand-logo"
                src="/icons/logo.svg"
                alt="Starbelly-logo"
              />
            </NavLink>
          </Box>
          <Box className="footer-social-icons">
            <a href="">
              <FaLinkedinIn />
            </a>
            <a href="">
              <FaInstagram />
            </a>
            <a href="">
              <FaFacebookF />
            </a>
            <a href="">
              <FaYoutube />
            </a>
          </Box>
          <Box className="footer-copyright-txt">
            © Copyright Starbelly. All rights reserved.
          </Box>
        </Stack>
      </Container>
    </Footers>
  );
}
