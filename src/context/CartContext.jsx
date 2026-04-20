import React, { createContext, useState } from 'react';

// 1. Create a Context for the Cart. We will import this in components that need cart data.
export const CartContext = createContext();

// 2. Create the Provider Component to wrap our App.
// It manages the global state (cart items, wishlist, etc.)
export const CartProvider = ({ children }) => {
  // `cartItems` and `wishlistItems` will store the product data.
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  // ** CART FUNCTIONS **

  // Function to add a product to the cart
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Check if product is already in the cart
      const existingItemIndex = prevItems.findIndex((item) => item.id === product.id);
      
      if (existingItemIndex !== -1) {
        // If it exists, copy the array, increase the quantity, and return the new array
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += 1;
        return updatedItems;
      }
      
      // If it's a new item, add it with a default quantity of 1
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Function to remove entire item from cart using ID
  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter(item => item.id !== productId));
  };

  // Function to change item quantity + or -
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId); // Remove item safely if quantity drops below 1
      return;
    }
    setCartItems((prevItems) => 
      prevItems.map((item) => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Function to completely clear the cart
  const clearCart = () => setCartItems([]);

  // ** WISHLIST FUNCTIONS **

  // Function to toggle an item in the wishlist
  const toggleWishlist = (product) => {
    setWishlistItems((prevItems) => {
      // Find if it exists in wishlist
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) {
        // Remove it if it was already there
        return prevItems.filter((item) => item.id !== product.id);
      } else {
        // Add it if it wasn't there
        return [...prevItems, product];
      }
    });
  };

  // 3. Combine all properties and functions into a single object
  const contextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    wishlistItems,
    toggleWishlist
  };

  // 4. Return the Provider so nested children get access to `contextValue`
  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};
