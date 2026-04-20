import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiShoppingCart, FiHeart, FiStar } from 'react-icons/fi';
import { fetchProductById } from '../services/api';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { toast } from 'react-toastify';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams(); // Get ID from the URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();

  useEffect(() => {
    const getProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        toast.error("Failed to load product details.");
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  if (loading) return <div className="page page-wrapper"><div className="loading-spinner">Loading...</div></div>;
  if (!product) return <div className="page page-wrapper"><div className="empty-state">Product not found.</div></div>;

  const isWishlisted = wishlistItems.some(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Added to cart!");
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    if (!isWishlisted) toast.info('Added to Wishlist!');
    else toast.info('Removed from Wishlist');
  };

  return (
    <div className="page page-wrapper">
      <div className="container py-4">
        <Link to="/products" className="back-link">
          <FiArrowLeft /> Back to Products
        </Link>
        
        <div className="details-container">
          {/* Image Section */}
          <div className="details-image-box">
            <img src={product.image} alt={product.title} className="details-image" />
          </div>
          
          {/* Info Section */}
          <div className="details-info">
            <span className="details-category">{product.category}</span>
            <h1 className="details-title">{product.title}</h1>
            
            <div className="details-rating">
              <FiStar className="star-icon" />
              <span>{product.rating?.rate}</span>
              <span className="rating-count">({product.rating?.count} reviews)</span>
            </div>
            
            <div className="details-price">₹{(product.price * 80).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
            
            <p className="details-desc">{product.description}</p>
            
            <div className="details-actions">
              <button className="btn btn-primary btn-large" onClick={handleAddToCart}>
                <FiShoppingCart /> add to bag
              </button>
              <button 
                className={`btn btn-outline btn-large btn-wishlist ${isWishlisted ? 'active' : ''}`} 
                onClick={handleWishlist}
              >
                <FiHeart className={isWishlisted ? 'heart-filled' : ''} />
                {isWishlisted ? 'saved' : 'save'}
              </button>
            </div>
            
            <div className="delivery-info">
              <p>🚚 Free shipping on orders over $50</p>
              <p>🔄 30-day return policy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
