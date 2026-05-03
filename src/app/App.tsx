import "../css/app.css";
import { Box, Button, Container, Stack, Typography } from "@mui/material";

function App() {
  return (
    <Container maxWidth="lg">
      <Stack direction={"column"}>
        <Box sx={{ py: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Starbelly Admin
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Vite + React + TypeScript + MUI + Redux setup tayyor.
          </Typography>
        </Box>
        <Button variant="contained">Contained</Button>
      </Stack>
    </Container>
  );
}

export default App;
