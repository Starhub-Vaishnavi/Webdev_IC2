import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import './Cart.css';

const Cart = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * 80 * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="page page-wrapper bg-gray">
        <div className="container py-4 text-center empty-cart-container">
          <FiShoppingCart className="empty-cart-icon" />
          <h2 className="empty-cart-title">cart is empty</h2>
          <p className="empty-cart-text">nothing to see here yet.</p>
          <Link to="/products" className="btn btn-primary">
            start browsing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-wrapper bg-gray">
      <div className="container py-4">
        <div className="cart-header">
          <h1 className="page-title">your bag.</h1>
          <button onClick={clearCart} className="btn-clear-cart">
            <FiTrash2 /> empty cart
          </button>
        </div>

        <div className="cart-layout">
          <div className="cart-items-section">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary-section">
            <div className="summary-card">
              <h3 className="summary-title">summary.</h3>
              
              <div className="summary-row">
                <span>subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="summary-row">
                <span>tax (8%)</span>
                <span>₹{tax.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="summary-row">
                <span>shipping</span>
                <span>free</span>
              </div>
              
              <div className="summary-divider"></div>
              
              <div className="summary-row summary-total">
                <span>total</span>
                <span>₹{total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>

              <button 
                className="btn btn-primary btn-full"
                onClick={() => navigate('/checkout')}
              >
                checkout <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
