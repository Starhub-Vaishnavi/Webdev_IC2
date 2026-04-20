import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { toast } from 'react-toastify';
import './Checkout.css';

// Form validation schema using Yup
const schema = yup.object().shape({
  firstName: yup.string().required('required'),
  lastName: yup.string().required('required'),
  email: yup.string().email('invalid email').required('required'),
  address: yup.string().required('required'),
  city: yup.string().required('required'),
  zipCode: yup.string().required('required'),
  cardNumber: yup.string().matches(/^[0-9]{16}$/, '16 digits').required('required'),
  expiry: yup.string().matches(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, 'Format MM/YY').required('required'),
  cvv: yup.string().matches(/^[0-9]{3,4}$/, '3 or 4 digits').required('required'),
});

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  // Initialize React Hook Form
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * 80 * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const onSubmit = (data) => {
    // In a real app we'd send this to a server
    console.log("Order Data:", data);
    toast.success('order placed! you will get an email soon.', { autoClose: 5000 });
    clearCart();
    navigate('/');
  };

  // If cart is empty, redirect back
  if (cartItems.length === 0) {
    return (
      <div className="page page-wrapper bg-gray flex-center">
        <div className="empty-state">
          <h3>cart is empty.</h3>
          <button className="btn btn-primary mt-4" onClick={() => navigate('/products')}>go back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-wrapper bg-gray">
      <div className="container py-4">
        <h1 className="page-title">checkout.</h1>
        
        <div className="checkout-layout">
          {/* Form Section */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit(onSubmit)} className="checkout-form">
              {/* Shipping Information */}
              <h3 className="form-section-title">1. shipping info</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>first name</label>
                  <input type="text" {...register('firstName')} className={errors.firstName ? 'error-input' : ''} />
                  {errors.firstName && <span className="error-text">{errors.firstName.message}</span>}
                </div>
                <div className="form-group">
                  <label>last name</label>
                  <input type="text" {...register('lastName')} className={errors.lastName ? 'error-input' : ''} />
                  {errors.lastName && <span className="error-text">{errors.lastName.message}</span>}
                </div>
              </div>
              
              <div className="form-group">
                <label>email address</label>
                <input type="email" {...register('email')} className={errors.email ? 'error-input' : ''} />
                {errors.email && <span className="error-text">{errors.email.message}</span>}
              </div>

              <div className="form-group">
                <label>address</label>
                <input type="text" {...register('address')} className={errors.address ? 'error-input' : ''} />
                {errors.address && <span className="error-text">{errors.address.message}</span>}
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>city</label>
                  <input type="text" {...register('city')} className={errors.city ? 'error-input' : ''} />
                  {errors.city && <span className="error-text">{errors.city.message}</span>}
                </div>
                <div className="form-group">
                  <label>zip code</label>
                  <input type="text" {...register('zipCode')} className={errors.zipCode ? 'error-input' : ''} />
                  {errors.zipCode && <span className="error-text">{errors.zipCode.message}</span>}
                </div>
              </div>

              {/* Payment Information */}
              <h3 className="form-section-title mt-4">2. payment details</h3>
              <div className="form-group">
                <label>card number</label>
                <input type="text" placeholder="0000 0000 0000 0000" {...register('cardNumber')} className={errors.cardNumber ? 'error-input' : ''} />
                {errors.cardNumber && <span className="error-text">{errors.cardNumber.message}</span>}
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>expiry (MM/YY)</label>
                  <input type="text" placeholder="MM/YY" {...register('expiry')} className={errors.expiry ? 'error-input' : ''} />
                  {errors.expiry && <span className="error-text">{errors.expiry.message}</span>}
                </div>
                <div className="form-group">
                  <label>cvv</label>
                  <input type="text" placeholder="123" {...register('cvv')} className={errors.cvv ? 'error-input' : ''} />
                  {errors.cvv && <span className="error-text">{errors.cvv.message}</span>}
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-submit">
                pay ₹{total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </button>
            </form>
          </div>

          {/* Checkout Summary */}
          <div className="checkout-summary-section">
            <div className="summary-card">
              <h3 className="summary-title">summary.</h3>
              <div className="checkout-items-preview">
                {cartItems.map((item) => (
                  <div key={item.id} className="preview-item">
                    <img src={item.image} alt={item.title} />
                    <div className="preview-info">
                      <p className="preview-title text-truncate">{item.title}</p>
                      <p className="preview-qty">qty: {item.quantity}</p>
                    </div>
                    <span className="preview-price">₹{(item.price * 80 * item.quantity).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                ))}
              </div>
              
              <div className="summary-divider"></div>
              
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
