import React from "react";
import { Container, Typography, Box, Grid, Link } from "@mui/material";
import styled from "styled-components";
import { StyledButton } from "../../components/StyledButton";

const SectionWrapper = styled.section`
  padding: 100px 0;
  background-color: #ffffff;
`;

const ImagePlaceholder = styled(Box)`
  background-color: #e0e0e0;
  height: 450px;
  width: 100%;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ContentBlock = ({
  subtitle,
  title,
  description,
  reverse,
  btnText = "Начать",
}) => (
  <Grid
    container
    spacing={0}
    direction={reverse ? "row-reverse" : "row"}
    alignItems="center"
    sx={{ mb: 10 }}
  >
    <Grid item xs={12} md={6}>
      <ImagePlaceholder>
        <Typography variant="h4" color="grey.500">
          Image
        </Typography>
      </ImagePlaceholder>
    </Grid>
    <Grid item xs={12} md={6}>
      <Box sx={{ p: { xs: 4, md: 8 } }}>
        <Typography
          variant="overline"
          sx={{ color: "#2e7d32", fontWeight: "bold", letterSpacing: 1 }}
        >
          {subtitle}
        </Typography>
        <Typography
          variant="h3"
          sx={{ fontWeight: 700, mt: 1, mb: 3, lineHeight: 1.2 }}
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, fontSize: "1.1rem" }}
        >
          {description}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <StyledButton sx={{ py: 1, px: 4 }}>{btnText}</StyledButton>
          <Link
            href="#"
            underline="hover"
            sx={{
              color: "black",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
            }}
          >
            Подробнее <span style={{ marginLeft: "8px" }}>→</span>
          </Link>
        </Box>
      </Box>
    </Grid>
  </Grid>
);

const Mechanism = () => {
  return (
    <SectionWrapper>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 12 }}>
          <Typography variant="overline" color="textSecondary">
            Действие
          </Typography>
          <Typography variant="h2" sx={{ fontWeight: 800, mt: 1 }}>
            Тройной механизм работает
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ mt: 2 }}>
            Каждый уровень усиливает другой на вашем поле
          </Typography>
        </Box>

        {/* Химия - Молекулы */}
        <ContentBlock
          subtitle="Химия / Молекулы"
          title="Сера открывает путь питанию"
          description="Источник легкодоступной серы $SO_4^{2-}$ и подвижного кальция. Растворимость в 200 раз выше, чем у извести, что позволяет Ca²+ мгновенно вытеснять токсичный алюминий."
          btnText="Узнать"
        />

        {/* Физика - Структура */}
        <ContentBlock
          subtitle="Физика / Структура"
          title="Почва впитывает воду быстрее"
          reverse
          description="Ионы Ca²+ нейтрализуют заряды глинистых частиц, склеивая их в водопрочные агрегаты. Скорость инфильтрации воды увеличивается с 15-20 до 50-70 мм/час."
          btnText="Начать"
        />

        {/* Биология - Жизнь */}
        <ContentBlock
          subtitle="Биология / Жизнь"
          title="Микробы просыпаются и размножаются"
          description="Кальций и сера — ключ к азотфиксации. Синергия элементов активирует почвенную микробиоту, увеличивая популяции полезных микроорганизмов на 150-300%."
          btnText="Начать"
        />
      </Container>
    </SectionWrapper>
  );
};

export default Mechanism;
