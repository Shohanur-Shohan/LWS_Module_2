import { DI_DECREMENT, DI_INCREMENT } from "./actionTypes";

export const increment = (value) => {
  return {
    type: DI_INCREMENT,
    payload: value,
  };
};

export const decrement = (value) => {
  return {
    type: DI_DECREMENT,
    payload: value,
  };
};
