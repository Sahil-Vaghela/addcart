import React from 'react'

function Cart({cartproduct}) {
  return (
    <div>
      <h1>Cart</h1>
      {
        cartproduct.map((data)=>{
            return(
                <div>
                <h1>{data.price}</h1>
                <h1>{data.name}</h1>
                <button>remove</button>
                </div>
            )
        })
      }
    </div>
  )
}

export default Cart
