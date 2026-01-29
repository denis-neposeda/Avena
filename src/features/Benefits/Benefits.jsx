import React from "react";
import { Container, Grid, Box, Typography, Link } from "@mui/material";
import { Agriculture, Science, TrendingUp } from "@mui/icons-material";

const benefitsData = [
  {
    icon: <Agriculture color="success" fontSize="large" />,
    title: "Сера исчезла",
    text: "Кислотные дожди забрали серу из почвы за десятилетия.",
  },
  {
    icon: <Science color="success" fontSize="large" />,
    title: "Растения голодают",
    text: "Без серы азот остается нитратом, а не становится белком.",
  },
  {
    icon: <TrendingUp color="success" fontSize="large" />,
    title: "Потолок достигнут",
    text: "Ваш урожай уперся в агрохимический потолок.",
  },
];

const Benefits = () => (
  <Container sx={{ py: 12 }}>
    <Grid container spacing={8} alignItems="center">
      <Grid item xs={12} md={6}>
        <Box
          sx={{
            bgcolor: "#f0f0f0",
            height: 450,
            borderRadius: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Место для изображения */}
          <Typography variant="h4" color="grey.400">
            Image
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={6}>
        {benefitsData.map((item, index) => (
          <Box key={index} sx={{ display: "flex", gap: 3, mb: 5 }}>
            {item.icon}
            <Box>
              <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
                {item.title}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {item.text}
              </Typography>
              <Link
                href="#"
                sx={{
                  mt: 1,
                  display: "block",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                Узнать больше
              </Link>
            </Box>
          </Box>
        ))}
      </Grid>
    </Grid>
  </Container>
);

export default Benefits;
