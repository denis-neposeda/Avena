import React from "react";
import { Container, Typography, Box, Grid, Link } from "@mui/material";
import styled from "styled-components";
import { Inventory2 } from "@mui/icons-material";
import { StyledButton } from "../../components/StyledButton";

const CatalystWrapper = styled.section`
  padding: 100px 0;
  background-color: #f0f7f4;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ImageCard = styled(Box)`
  position: relative;
  height: 550px; // Немного увеличим высоту для солидности
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  background:
    linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.5)),
    url(${(props) => props.bgImage});
  background-size: cover;
  background-position: center;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }
`;

const CardContent = styled(Box)`
  z-index: 2;
  text-align: center; // Центрируем текст внутри
  padding: 40px;
  max-width: 450px; // Ограничиваем ширину текста для лучшей читаемости
  display: flex;
  flex-direction: column;
  align-items: center; // Центрируем иконку и кнопки по горизонтали
`;

const Catalyst = () => (
  <CatalystWrapper>
    <Container maxWidth="lg">
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Typography
          variant="overline"
          sx={{ color: "#2e7d32", fontWeight: 800, letterSpacing: 2 }}
        >
          Катализатор
        </Typography>
        <Typography variant="h2" sx={{ fontWeight: 800, mt: 1, mb: 2 }}>
          Питание, которое уже ждет
        </Typography>
        <Typography
          variant="h6"
          color="textSecondary"
          sx={{ maxWidth: "600px", mx: "auto" }}
        >
          Сера и кальций разблокируют фосфор, азот и калий в почве
        </Typography>
      </Box>

      <Grid container spacing={4} justifyContent="center">
        {/* Карточка 1 */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{ display: "flex", justifyContent: "center" }}
        >
          <ImageCard bgImage="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2070">
            <CardContent>
              <Inventory2 sx={{ mb: 3, fontSize: 50, opacity: 0.9 }} />
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
                Фосфор в 6 раз доступнее
              </Typography>
              <Typography
                variant="body1"
                sx={{ mb: 4, opacity: 0.9, lineHeight: 1.6 }}
              >
                Молекулы гранул работают как ключ к питательным веществам,
                которые уже лежат в вашей земле.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                <StyledButton
                  variant="contained"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    backdropFilter: "blur(8px)",
                    px: 4,
                  }}
                >
                  Узнать
                </StyledButton>
                <Link
                  href="#"
                  color="inherit"
                  sx={{ fontWeight: 600, textDecoration: "none" }}
                >
                  Смотреть ›
                </Link>
              </Box>
            </CardContent>
          </ImageCard>
        </Grid>

        {/* Карточка 2 */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{ display: "flex", justifyContent: "center" }}
        >
          <ImageCard bgImage="https://images.unsplash.com/photo-1624439048384-37748891f7c3?q=80&w=1974">
            <CardContent>
              <Inventory2 sx={{ mb: 3, fontSize: 50, opacity: 0.9 }} />
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
                Гранулы без пыли
              </Typography>
              <Typography
                variant="body1"
                sx={{ mb: 4, opacity: 0.9, lineHeight: 1.6 }}
              >
                Идеальная сыпучесть и равномерное распределение. Прогнозируемый
                результат на каждом гектаре.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                <StyledButton
                  variant="contained"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    backdropFilter: "blur(8px)",
                    px: 4,
                  }}
                >
                  Подробнее
                </StyledButton>
                <Link
                  href="#"
                  color="inherit"
                  sx={{ fontWeight: 600, textDecoration: "none" }}
                >
                  Смотреть ›
                </Link>
              </Box>
            </CardContent>
          </ImageCard>
        </Grid>
      </Grid>
    </Container>
  </CatalystWrapper>
);

export default Catalyst;
