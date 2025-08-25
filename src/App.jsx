import React from 'react'
import Products from './components/Products'
import Toys from './components/Toys'
import Mobiles from './components/Mobiles'
import MoneyBank from './components/MoneyBank'

const App = () => {

  
  return (
    <div style={{margin:"100px"}}>
      <h1 style={{textAlign:"center", marginBottom:"30px"}}>Store🏪</h1>
    <div style={{display:"flex", justifyContent:"space-evenly", maxWidth:"1200px", gap:"50px", margin:"0 auto"}}>
      <Products/>
      <Toys/>
      <Mobiles/>
      </div>
      <div style={{textAlign:"center", marginTop:"70px"}}><MoneyBank/></div>
      
    
    </div>
  )
}

export default App
