import React from 'react';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-image" />
      
      <div className="cart-item-details">
        <h4 className="cart-item-title">{item.title}</h4>
        <p className="cart-item-price">₹{(item.price * 80).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
        
        <div className="cart-item-actions">
          <div className="quantity-controls">
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="qty-btn" aria-label="Decrease quantity">
              <FiMinus />
            </button>
            <span className="qty-value">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="qty-btn" aria-label="Increase quantity">
              <FiPlus />
            </button>
          </div>
          
          <button onClick={() => removeFromCart(item.id)} className="remove-btn" title="Remove Item">
            <FiTrash2 /> remove
          </button>
        </div>
      </div>
      
      <div className="cart-item-total">
        ₹{(item.price * 80 * item.quantity).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
      </div>
    </div>
  );
};

export default CartItem;
