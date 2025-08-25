import { mobileState } from "./store"


export let mobileReducer = (state = mobileState, action) => {


    switch (action.type) {
        case "BUY_MOBILE":
            return {...state, mobiles: state.mobiles - 1};
    
        default:
            return state;
    }
}