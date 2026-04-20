import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiShoppingBag, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import './Navbar.css';

/**
 * Navbar Component
 * Displays links, logo, and icons for cart/wishlist with active badges.
 */
const Navbar = () => {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  // Calculate total items in cart (sumulating quantities)
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  return (
    <nav className="navbar">
      <div className="container nav-container">
        {/* Brand Logo */}
        <NavLink to="/" className="nav-brand">
          <div className="brand-icon-wrapper">
            <FiShoppingBag className="brand-icon" />
          </div>
          <span className="brand-text">ShopReact</span>
        </NavLink>

        {/* Center Links */}
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <FiHome /> Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <FiShoppingBag /> Products
          </NavLink>
        </div>

        {/* Right side Icons */}
        <div className="nav-icons">
          <NavLink to="/wishlist" className="icon-wrapper">
            <FiHeart className="icon" />
            {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
          </NavLink>
          <NavLink to="/cart" className="icon-wrapper">
            <FiShoppingCart className="icon" />
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
