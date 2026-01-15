import React, { useState } from 'react'
import ShoppingCart from './ShoppingCart'
import Product from './Product'
import Cart from './Cart'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const [cartallproduct,setcartallproduct]=useState([])
  function addcart(a) {
    setcartallproduct((p)=>{
      const cartproduct = [...p,a]
      return cartproduct
    })
  }
  const r = createBrowserRouter([
    {
      path:'/',
      element:<Product addcart={addcart}/>
    },
    {
      path:'/cart',
      element:<Cart cartproduct={cartallproduct}/>
    }
  ])
  return (
    <div>
      {/* <ShoppingCart/> */}
      <RouterProvider router={r}/>

    </div>
  )
}

export default App
