import React from 'react'
import "./styles.css";
import { useSelector, useDispatch } from 'react-redux';
import BuyToy from '../store/actions/toyAction';

const Toys = () => {
    let data = useSelector(state => state.toyReducer.toys);

    let dispatch = useDispatch();
    
  return (
    <div className='items'>
      <h1 style={{fontSize:"30px"}}>No. of Toys: {data}</h1>
      <button onClick={() => dispatch(BuyToy())} className='btn-group'>Buy Products</button>
    </div>
  )
}

export default Toys
