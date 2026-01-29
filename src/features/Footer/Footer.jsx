import React from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  TextField,
  Link,
  Stack,
} from "@mui/material";
import styled from "styled-components";
import { Facebook, Instagram, LinkedIn, YouTube, X } from "@mui/icons-material";
import { StyledButton } from "../../components/StyledButton";

const FooterWrapper = styled.footer`
  background-color: #1b5e20; /* Темно-зеленый фон из макета */
  color: white;
  padding: 80px 0 40px 0;
`;

const Footer = () => (
  <FooterWrapper>
    <Container maxWidth="lg">
      <Grid container justifyContent="space-between">
        {/* ЛЕВАЯ ЧАСТЬ: Логотип и подписка */}
        <Grid item xs={12} md={4}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
            Logo
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
            Получайте новости о технологиях и урожаях.
          </Typography>
          <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
            <TextField
              placeholder="Ваша почта"
              variant="outlined"
              size="small"
              sx={{
                bgcolor: "rgba(255,255,255,0.1)",
                borderRadius: 1,
                input: { color: "white" },
                "& fieldset": { border: "none" },
                maxWidth: "350px",
                width: "100%",
              }}
            />
            <StyledButton
              variant="contained"
              sx={{ bgcolor: "#2e7d32", color: "white", whiteSpace: "nowrap" }}
            >
              Подписать
            </StyledButton>
          </Box>
          <Typography variant="caption" sx={{ opacity: 0.6 }}>
            Подписываясь, вы соглашаетесь с политикой конфиденциальности и даете
            согласие на получение обновлений.
          </Typography>
        </Grid>

        {/* ПРАВАЯ ЧАСТЬ: Навигация и соцсети */}
        <Grid item xs={12} md={7}>
          <Grid container spacing={4} justifyContent="flex-end">
            <Grid item xs={6} sm={4}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", mb: 2 }}
              >
                О компании
              </Typography>
              <Stack spacing={1}>
                {[
                  "О продукте",
                  "Как работает",
                  "Кейсы урожаев",
                  "Преимущества",
                  "Технология",
                ].map((link) => (
                  <Link
                    key={link}
                    href="#"
                    color="inherit"
                    underline="none"
                    sx={{ opacity: 0.8, fontSize: "0.9rem" }}
                  >
                    {link}
                  </Link>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={6} sm={4}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", mb: 2 }}
              >
                Контакты
              </Typography>
              <Stack spacing={1}>
                {[
                  "Написать нам",
                  "Звонить",
                  "Образцы почвы",
                  "Консультация",
                  "Партнерство",
                ].map((link) => (
                  <Link
                    key={link}
                    href="#"
                    color="inherit"
                    underline="none"
                    sx={{ opacity: 0.8, fontSize: "0.9rem" }}
                  >
                    {link}
                  </Link>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", mb: 2 }}
              >
                Следите за нами
              </Typography>
              <Stack spacing={1}>
                <Link
                  href="#"
                  color="inherit"
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <Facebook fontSize="small" /> Facebook
                </Link>
                <Link
                  href="#"
                  color="inherit"
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <Instagram fontSize="small" /> Instagram
                </Link>
                <Link
                  href="#"
                  color="inherit"
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <X fontSize="small" /> X
                </Link>
                <Link
                  href="#"
                  color="inherit"
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <LinkedIn fontSize="small" /> LinkedIn
                </Link>
                <Link
                  href="#"
                  color="inherit"
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <YouTube fontSize="small" /> YouTube
                </Link>
              </Stack>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* НИЖНЯЯ ЧАСТЬ: Копирайт и ссылки */}
      <Box
        sx={{
          mt: 10,
          pt: 4,
          borderTop: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="caption" sx={{ opacity: 0.6 }}>
          © 2025 ООО «Авена». Все права защищены.
        </Typography>
        <Stack direction="row" spacing={3}>
          <Link
            href="#"
            color="inherit"
            sx={{ fontSize: "0.75rem", opacity: 0.6 }}
          >
            Политика конфиденциальности
          </Link>
          <Link
            href="#"
            color="inherit"
            sx={{ fontSize: "0.75rem", opacity: 0.6 }}
          >
            Условия использования
          </Link>
          <Link
            href="#"
            color="inherit"
            sx={{ fontSize: "0.75rem", opacity: 0.6 }}
          >
            Настройки cookies
          </Link>
        </Stack>
      </Box>
    </Container>
  </FooterWrapper>
);

export default Footer;
