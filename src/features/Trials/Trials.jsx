import React from "react";
import { Container, Typography, Box, Grid, Link, Chip } from "@mui/material";
import styled from "styled-components";

// Обертка для всей секции
const TrialsWrapper = styled.section`
  padding: 80px 0;
  background-color: #ffffff;
`;

// Маленькая компактная карточка с текстом поверх
const CompactTrialCard = styled(Box)`
  position: relative;
  height: 320px; // Уменьшенная высота, чтобы страница не была длинной
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 24px;
  color: white;
  background:
    linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.8)),
    url(${(props) => props.bgImage});
  background-size: cover;
  background-position: center;
  cursor: pointer;
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: scale(1.03); // Легкий зум при наведении
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);

    & .read-more {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ReadMoreLabel = styled(Typography)`
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
  font-weight: 600;
  font-size: 0.85rem;
  margin-top: 8px;
  display: flex;
  align-items: center;
  gap: 5px;
`;

const Trials = () => {
  const trialsData = [
    {
      label: "Соя",
      stats: "+38% урожайности",
      title: "136% бобов на растение больше",
      image:
        "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80",
    },
    {
      label: "Подсолнечник",
      stats: "Корни > 90 см",
      title: "Глубокое проникновение в слои почвы",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    },
    {
      label: "Все культуры",
      stats: "+2-3% масличности",
      title: "Стабильный рост качественных показателей",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <TrialsWrapper>
      <Container maxWidth="lg">
        {/* Центрированный заголовок */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="overline"
            sx={{ color: "#2e7d32", fontWeight: 800, letterSpacing: 1.5 }}
          >
            Результаты
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, mt: 1 }}>
            Испытания в Башкортостане
          </Typography>
        </Box>

        <Grid container spacing={3} justifyContent="center">
          {trialsData.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <CompactTrialCard bgImage={item.image}>
                <Box sx={{ position: "absolute", top: 16, left: 16 }}>
                  <Chip
                    label={item.label}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.9)",
                      fontWeight: 700,
                      color: "#1b5e20",
                    }}
                  />
                </Box>

                <Typography
                  variant="caption"
                  sx={{
                    textTransform: "uppercase",
                    fontWeight: 600,
                    opacity: 0.8,
                  }}
                >
                  {item.stats}
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, lineHeight: 1.2, mt: 0.5 }}
                >
                  {item.title}
                </Typography>

                <ReadMoreLabel className="read-more">
                  Читать кейс <span>→</span>
                </ReadMoreLabel>
              </CompactTrialCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </TrialsWrapper>
  );
};

export default Trials;
