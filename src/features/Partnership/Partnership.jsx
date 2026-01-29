import React from "react";
import { Container, Typography, Box, Grid, Link } from "@mui/material";
import styled from "styled-components";

const SectionWrapper = styled.section`
  padding: 60px 0; /* Уменьшили отступы секции */
  background-color: #ffffff;
`;

const CompactPartnerCard = styled(Box)`
  position: relative;
  height: 300px; /* Существенно уменьшили высоту */
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px;
  color: white;
  background:
    linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.8)),
    url(${(props) => props.bgImage});
  background-size: cover;
  background-position: center;
  transition: transform 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Partnership = () => {
  const data = [
    {
      subtitle: "Анализ",
      title: "Почва говорит сама за себя",
      desc: "Микроэлементы и pH в одном отчете.",
      img: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=400",
    },
    {
      subtitle: "Севооборот",
      title: "Ваша ротация культур",
      desc: "Индивидуальный подход к каждой культуре.",
      img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=400",
    },
    {
      subtitle: "Результат",
      title: "Урожай растет",
      desc: "Эффективность питания без лишних затрат.",
      img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=400",
    },
  ];

  return (
    <SectionWrapper>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            variant="overline"
            sx={{ fontWeight: 800, color: "text.secondary" }}
          >
            Партнерство
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, mt: 1 }}>
            Мы сопровождаем урожай
          </Typography>
        </Box>

        {/* container spacing={2} и md={4} гарантируют 3 колонки в ряд */}
        <Grid container spacing={2} justifyContent="center">
          {data.map((item, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <CompactPartnerCard bgImage={item.img}>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    opacity: 0.8,
                  }}
                >
                  {item.subtitle}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, mb: 1, lineHeight: 1.2 }}
                >
                  {item.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mb: 2, opacity: 0.8, fontSize: "0.8rem" }}
                >
                  {item.desc}
                </Typography>
                <Link
                  href="#"
                  color="inherit"
                  sx={{
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  Смотреть ›
                </Link>
              </CompactPartnerCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </SectionWrapper>
  );
};

export default Partnership;
