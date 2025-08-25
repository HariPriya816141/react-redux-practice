import { productState } from "./store"


export let  productReducer = (state = productState, action) => {

    switch(action.type){
        case "BUY_PRODUCT":
            return {...state, products:state.products - 1};

            default:
                return state;
    }
}