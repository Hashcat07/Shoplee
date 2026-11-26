import { Outlet } from "react-router"
import Navbar from "./components/Navbar"
import { useState } from "react"
import './App.css'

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

  function increment(productId) {
    const newItems = cartItems.map(prod => {
        if (prod.id === productId) {
            return { ...prod, quantity: prod.quantity + 1 }
        }
        return prod
    })

    setCartItems(newItems)
}

function decrement(productId) {
    const newItems = cartItems.map(prod => {
        if (prod.id === productId) {
            return { ...prod, quantity: Math.max(1, prod.quantity - 1) }
        }
        return prod
    })

    setCartItems(newItems)
}

    return (
      <>
        <Navbar cartItems={cartItems}/>
        <Outlet context={{cartItems,addItems,removeItems,increment,decrement}}/>
      </>
    )
}

export default App