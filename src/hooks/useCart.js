import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Custom Hook: useCart
 * Purpose: Provides an easy shorthand to access Cart context.
 * Instead of importing CartContext and useContext everywhere, we just call useCart()
 */
export const useCart = () => {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  
  return {
    cartItems: context.cartItems,
    addToCart: context.addToCart,
    removeFromCart: context.removeFromCart,
    updateQuantity: context.updateQuantity,
    clearCart: context.clearCart
  };
};
