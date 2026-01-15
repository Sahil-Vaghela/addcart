import React, { useState } from 'react'
import data from './Data'

function Product({addcart}) {
    const [products,setproducts]=useState(data)
  return (
    <div>
      {
        products.map((data)=>{
            return(
                <div>
                <h1>{data.price}</h1>
                <h1>{data.name}</h1>
                <button onClick={()=>{addcart(data)}}>cart</button>
                </div>
            )
        })
      }
    </div>
  )
}

export default Product
