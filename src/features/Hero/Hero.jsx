import React from "react";
import styled from "styled-components";
import { Container, Typography, Box, TextField } from "@mui/material";
import { StyledButton } from "../../components/StyledButton";

const HeroWrapper = styled.section`
  background:
    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)),
    url("https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2070");
  background-size: cover;
  background-position: center;
  min-height: 80vh;
  display: flex;
  align-items: center;
  color: white;
  text-align: center;
`;

const Hero = () => (
  <HeroWrapper>
    <Container maxWidth="md">
      <Typography variant="h2" sx={{ fontWeight: 700, mb: 2 }}>
        Раскройте скрытый резерв урожайности
      </Typography>
      <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
        Гранулированный сульфат кальция возвращает растениям то, что забрали
        кислотные дожди...
      </Typography>

      <Box
        sx={{
          display: "inline-flex",
          gap: 1,
          bgcolor: "rgba(255,255,255,0.15)",
          p: 1,
          borderRadius: 1,
        }}
      >
        <TextField
          placeholder="Ваша почта здесь"
          size="small"
          sx={{ bgcolor: "white", borderRadius: 1, width: "280px" }}
        />
        <StyledButton>Анализ</StyledButton>
      </Box>
    </Container>
  </HeroWrapper>
);

export default Hero;
