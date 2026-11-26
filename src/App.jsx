import { Outlet } from "react-router"
import Navbar from "./components/Navbar"
import { useState } from "react"

const App=()=>{

  const [cartItems,setCartItems]=useState([])
  
  function addItems(product,quantity){
    const exisitng=cartItems.find(prod=>prod.id===product.id)
    if(exisitng){
      const newItems=cartItems.map(prod=>{
        if(prod.id===product.id)
          return {...prod,quantity:prod.quantity+quantity}
        return prod
      })
      setCartItems(newItems)
    }
    else
    setCartItems([...cartItems,{...product,quantity}])
  }

  function removeItems(productId){
    const newItems=cartItems.filter(prod=>prod.id!==productId)
    setCartItems(newItems)
  }

    return (
      <>
        <Navbar/>
        <Outlet context={{addItems,removeItems}}/>
      </>
    )
}

export default App