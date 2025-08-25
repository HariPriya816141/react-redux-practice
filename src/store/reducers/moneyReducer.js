import { moneyState } from "./store";

export let moneyReducer = (state = moneyState, action) => {
  switch (action.type) {
    case "BUY_PRODUCT":
      return { ...state, totalMoney: state.totalMoney + 100 };

    case "BUY_TOY":
      return { ...state, totalMoney: state.totalMoney + 75 };

    case "BUY_MOBILE":
      return { ...state, totalMoney: state.totalMoney + 8000 };

    default:
      return state;
  }
};
