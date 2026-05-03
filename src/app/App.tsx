import "../css/app.css";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { RippleBadge } from "./MaterialTheme/styled";

function App() {
  return (
    <Container sx={{ background: "orange" }}>
      <Stack direction={"column"}>
        <Box sx={{ py: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Starbelly Admin
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Vite + React + TypeScript + MUI + Redux setup tayyor.
          </Typography>
        </Box>
        <Box>
          <RippleBadge badgeContent={4}>
            <Button variant="contained">Contained</Button>
          </RippleBadge>
        </Box>
      </Stack>
    </Container>
  );
}

export default App;
