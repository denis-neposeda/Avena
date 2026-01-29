import styled from "styled-components";
import { Button } from "@mui/material";

export const StyledButton = styled(Button)`
  && {
    /* Цвет фона (зеленый агро-стиль) */
    background-color: #2e7d32;
    color: #ffffff;
    padding: 10px 28px;
    border-radius: 4px;
    text-transform: none; /* Убираем капслок, который в MUI по дефолту */
    font-weight: 600;
    font-size: 1rem;
    box-shadow: none;
    transition: all 0.2s ease-in-out;

    &:hover {
      background-color: #1b5e20;
      box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.15);
    }

    &:active {
      transform: translateY(1px);
    }

    /* Стили для варианта 'outlined', если понадобится */
    &.MuiButton-outlined {
      background-color: transparent;
      color: #2e7d32;
      border: 2px solid #2e7d32;

      &:hover {
        background-color: rgba(46, 125, 50, 0.04);
      }
    }
  }
`;
