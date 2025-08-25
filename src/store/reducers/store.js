import {createStore, combineReducers} from "redux";
import { productReducer } from "./productReducers";
import { toyReducer } from "./toyReducer";
import { mobileReducer } from "./mobileReducer";
import { moneyReducer } from "./moneyReducer";

export let productState = {
    products: 100,
}

export let toysState = {
    toys: 150,
}

export let mobileState = {
    mobiles: 200,
}

export let moneyState = {
    totalMoney: 0,
}


let rootR = combineReducers({productReducer, toyReducer, mobileReducer, moneyReducer})
let store = createStore(rootR);
export default store;