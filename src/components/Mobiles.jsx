import React from 'react'
import "./styles.css"
import { useSelector, useDispatch } from 'react-redux'
import BuyMobile from '../store/actions/mobileAction';

const Mobiles = () => {
    let data = useSelector(state => state.mobileReducer.mobiles);
    let dispatch = useDispatch();
  return (
    <div className='items'>
      <h1 style={{fontSize:"30px"}}>No. of Mobiles: {data}</h1>
      <button onClick={() => dispatch(BuyMobile())} className="btn-group">
        Buy Products
      </button>
    </div>
  )
}

export default Mobiles
