import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Link,
  Container,
} from "@mui/material";
import { StyledButton } from "../../components/StyledButton";

const Header = () => (
  <AppBar
    position="sticky"
    color="default"
    elevation={1}
    sx={{ bgcolor: "#f5f7f8" }}
  >
    <Container>
      <Toolbar
        disableGutters
        sx={{ display: "flex", justifyContent: "space-between" }}
      >
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, fontWeight: "bold", cursor: "pointer" }}
        >
          Logo
        </Typography>
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 4,
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          {["О продукте", "Результаты", "Технология", "Ресурсы"].map((item) => (
            <Link
              key={item}
              href="#"
              underline="none"
              color="inherit"
              sx={{ fontWeight: 500, fontSize: "0.9rem" }}
            >
              {item}
            </Link>
          ))}
        </Box>
        <StyledButton variant="contained">Заказать</StyledButton>
      </Toolbar>
    </Container>
  </AppBar>
);

export default Header;
