import { DI_DECREMENT, DI_INCREMENT } from "./actionTypes";
const initialState = {
  value: 0,
};

const dynamicCounterReducer = (state = initialState, action) => {
  switch (action.type) {
    case DI_INCREMENT:
      return {
        ...state,
        value: state.value + action.payload,
      };

    case DI_DECREMENT:
      return {
        ...state,
        value: state.value - action.payload,
      };

    default:
      return state;
  }
};

export default dynamicCounterReducer;
