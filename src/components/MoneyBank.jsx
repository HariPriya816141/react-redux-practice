import React from 'react'
import { useSelector } from 'react-redux'

const MoneyBank = () => {
    let data = useSelector((state) => state.moneyReducer.totalMoney);
  return (
    <div>
      <h1 style={{fontSize:"40px"}}>Money Bank: {data}</h1>
    </div>
  )
}

export default MoneyBank
