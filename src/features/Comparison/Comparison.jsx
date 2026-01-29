import React from "react";
import {
  Container,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import styled from "styled-components";
import { Check, Close } from "@mui/icons-material";
import { StyledButton } from "../../components/StyledButton";

const GreenSection = styled.section`
  background-color: #2e7d32;
  color: white;
  padding: 100px 0;
  text-align: center;
`;

const ComparisonTable = styled(TableContainer)`
  background: transparent !important;
  box-shadow: none !important;
  margin-top: 50px;

  & .MuiTableCell-root {
    color: white !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2) !important;
    padding: 20px;
  }
`;

const HighlightedCell = styled(TableCell)`
  background-color: rgba(255, 255, 255, 0.1);
  font-weight: bold !important;
`;

const Comparison = () => (
  <GreenSection>
    <Container maxWidth="lg">
      <Typography variant="overline" sx={{ opacity: 0.8, fontWeight: 700 }}>
        Компания
      </Typography>
      <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>
        ООО «Авена» в Перми
      </Typography>
      <Typography variant="h6" sx={{ mb: 6, opacity: 0.9 }}>
        Гарифьянов Андрей Александрович основал компанию
      </Typography>

      <ComparisonTable component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 800 }}>
                Сравнение удобрений
              </TableCell>
              <HighlightedCell align="center">
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  Гранулы Авена
                </Typography>
                <Typography variant="caption">
                  Растворимость в 200 раз выше
                </Typography>
              </HighlightedCell>
              <TableCell align="center">
                <Typography variant="subtitle1">Гипс порошок</Typography>
                <Typography variant="caption">
                  Пылит и забивает технику
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Typography variant="subtitle1">Известь</Typography>
                <Typography variant="caption">Медленно растворяется</Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {[
              {
                label: "Равномерное распределение",
                v1: "Да",
                v2: "Нет",
                v3: "Нет",
              },
              {
                label: "Скорость впитывания воды почвой",
                v1: true,
                v2: true,
                v3: true,
              },
              {
                label: "Прогнозируемость результата",
                v1: true,
                v2: true,
                v3: true,
              },
              {
                label: "Активация азотфиксирующих бактерий",
                v1: true,
                v2: true,
                v3: false,
              },
              {
                label: "Доступность фосфора в почве",
                v1: true,
                v2: false,
                v3: false,
              },
            ].map((row, i) => (
              <TableRow key={i}>
                <TableCell>{row.label}</TableCell>
                <HighlightedCell align="center">
                  {typeof row.v1 === "string" ? (
                    row.v1
                  ) : (
                    <Check color="inherit" />
                  )}
                </HighlightedCell>
                <TableCell align="center">
                  {typeof row.v2 === "string" ? (
                    row.v2
                  ) : row.v2 ? (
                    <Check />
                  ) : (
                    <Close sx={{ opacity: 0.5 }} />
                  )}
                </TableCell>
                <TableCell align="center">
                  {typeof row.v3 === "string" ? (
                    row.v3
                  ) : row.v3 ? (
                    <Check />
                  ) : (
                    <Close sx={{ opacity: 0.5 }} />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ComparisonTable>

      <Box sx={{ mt: 6, display: "flex", justifyContent: "center", gap: 3 }}>
        <StyledButton
          variant="outlined"
          sx={{
            borderColor: "white",
            color: "white",
            "&:hover": { borderColor: "#e0e0e0" },
          }}
        >
          Заказать
        </StyledButton>
        <Typography
          sx={{ alignSelf: "center", cursor: "pointer", fontWeight: 600 }}
        >
          Подробнее ›
        </Typography>
      </Box>
    </Container>
  </GreenSection>
);

export default Comparison;
