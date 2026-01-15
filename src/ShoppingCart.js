import React, { useState } from 'react';

function ShoppingCart() {
  // Initialize the state variable `cartItems` with an initial value of 0
  const [cartItems, setCartItems] = useState(0);

  // Function to handle adding items to the cart
  const addToCart = () => {
    setCartItems(cartItems + 1);
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      <p>Items in Cart: {cartItems}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ShoppingCart;
