import { toysState } from "./store"

export let toyReducer = (state = toysState, action) => {
     switch (action.type) {
        case "BUY_TOY":
            return {...state, toys: state.toys - 1}
     
        default:
            return state;
     }
}