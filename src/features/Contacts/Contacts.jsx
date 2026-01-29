import React from "react";
import { Container, Typography, Box, Grid, Stack } from "@mui/material";
import { Email, Phone, LocationOn } from "@mui/icons-material";

const ContactItem = ({ icon, label, value }) => (
  <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ mb: 3 }}>
    <Box sx={{ color: "#2e7d32", mt: 0.5 }}>{icon}</Box>
    <Box>
      <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
        {label}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {value}
      </Typography>
    </Box>
  </Stack>
);

const Contacts = () => (
  <Container sx={{ py: 12 }}>
    <Grid container spacing={8} alignItems="center">
      <Grid item xs={12} md={6}>
        <Typography variant="overline" sx={{ fontWeight: 800 }}>
          Контакты
        </Typography>
        <Typography variant="h2" sx={{ fontWeight: 800, mt: 1, mb: 3 }}>
          Свяжитесь с нами
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 5 }}>
          ООО «Авена» готова ответить на все вопросы о вашем урожае.
        </Typography>

        <Box>
          <ContactItem icon={<Email />} label="Почта" value="info@avena.ru" />
          <ContactItem
            icon={<Phone />}
            label="Телефон"
            value="+7 (342) 200-0000"
          />
          <ContactItem
            icon={<LocationOn />}
            label="Офис"
            value="Пермь, Россия, ООО «Авена»"
          />
        </Box>
      </Grid>

      <Grid item xs={12} md={6}>
        <Box
          sx={{
            bgcolor: "#eeeeee",
            height: 500,
            borderRadius: 2,
            backgroundImage:
              "url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000)",
            backgroundSize: "cover",
          }}
        />
      </Grid>
    </Grid>
  </Container>
);

export default Contacts;
