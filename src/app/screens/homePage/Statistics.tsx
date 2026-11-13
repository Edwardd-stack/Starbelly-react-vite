import { Box, Container, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import Divider from "../../components/divider";

export default function Statistics() {
  const { t } = useTranslation();
  return (
    <div className="static-frame">
      <Container>
        <Stack className="info">
          <Stack className="static-box">
            <Box className="static-num">12</Box>
            <Box className="static-txt">{t("stats.restaurants")}</Box>
          </Stack>
          <Divider width="2" height="64" bg="#231e41" />
          <Stack className="static-box">
            <Box className="static-num">5</Box>
            <Box className="static-txt">{t("stats.experience")}</Box>
          </Stack>
          <Divider width="2" height="64" bg="#231e41" />
          <Stack className="static-box">
            <Box className="static-num">50+</Box>
            <Box className="static-txt">{t("stats.menu")}</Box>
          </Stack>
          <Divider width="2" height="64" bg="#231e41" />
          <Stack className="static-box">
            <Box className="static-num">300+</Box>
            <Box className="static-txt">{t("stats.clients")}</Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
