import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Custom Hook: useWishlist
 * Purpose: Similar to useCart, gives easy access to wishlist context functions.
 */
export const useWishlist = () => {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error("useWishlist must be used within a CartProvider");
  }
  
  return {
    wishlistItems: context.wishlistItems,
    toggleWishlist: context.toggleWishlist
  };
};
