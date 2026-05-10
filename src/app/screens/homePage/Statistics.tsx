import { Box, Container, Stack } from "@mui/material";
import Divider from "../../components/divider";

export default function Statistics() {
  return (
    <div className="static-frame">
      <Container>
        <Stack className="info">
          <Stack className="static-box">
            <Box className="static-num">12</Box>
            <Box className="static-txt">Restaurants</Box>
          </Stack>
          <Divider width="2" height="64" bg="#231e41" />
          <Stack className="static-box">
            <Box className="static-num">5</Box>
            <Box className="static-txt">Experience</Box>
          </Stack>
          <Divider width="2" height="64" bg="#231e41" />
          <Stack className="static-box">
            <Box className="static-num">50+</Box>
            <Box className="static-txt">Menu</Box>
          </Stack>
          <Divider width="2" height="64" bg="#231e41" />
          <Stack className="static-box">
            <Box className="static-num">300+</Box>
            <Box className="static-txt">Clients</Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
