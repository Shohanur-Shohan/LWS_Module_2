import { DECREMENT, INCREMENT } from "./actionTypes";

export const increment = () => {
  return {
    type: INCREMENT,
    // payload: value,
  };
};

export const decrement = () => {
  return {
    type: DECREMENT,
    // payload: value,
  };
};
