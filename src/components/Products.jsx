import React from "react";
import { useSelector, useDispatch } from "react-redux";
import BuyProduct from "../store/actions/productActions";
import "./styles.css";

const Products = () => {
  let data = useSelector((state) => state.productReducer.products);

  let dispatch = useDispatch();

  return (
    <div className="items">
      <h1 style={{fontSize:"30px"}}>No. of Products: {data}</h1>
      <button onClick={() => dispatch(BuyProduct())} className="btn-group">
        Buy Products
      </button>
    </div>
  );
};

export default Products;
