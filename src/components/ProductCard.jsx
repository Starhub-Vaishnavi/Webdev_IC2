import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { toast } from 'react-toastify';
import './ProductCard.css';

/**
 * ProductCard Component
 * Displays a single product elegantly with framer-motion animations
 */
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();

  // Check if product is in wishlist
  const isWishlisted = wishlistItems.some(item => item.id === product.id);

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating if wrapped in a Link (though buttons shouldn't be inside Links typically)
    addToCart(product);
    toast.success(`${product.title.substring(0, 20)}... added to cart!`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    if (!isWishlisted) {
      toast.info('Added to Wishlist!');
    } else {
      toast.info('Removed from Wishlist');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="product-card"
    >
      <div className="card-image-container">
        {/* We use an absolute link over the image to go to detail page */}
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.title} className="card-image" />
        </Link>
        
        {/* Wishlist Button floating over image */}
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`} 
          onClick={handleToggleWishlist}
          title="Wishlist"
        >
          <FiHeart className={isWishlisted ? 'heart-icon filled' : 'heart-icon'} />
        </button>

        {/* Category Label */}
        <span className="category-label">{product.category}</span>
      </div>

      <div className="card-content">
        <Link to={`/products/${product.id}`}>
          <h3 className="card-title text-truncate">{product.title}</h3>
        </Link>
        
        <div className="card-rating">
          <FiStar className="star-icon" />
          <span>{product.rating?.rate}</span>
          <span className="rating-count">({product.rating?.count})</span>
        </div>

        <div className="card-footer">
          <span className="card-price">₹{(product.price * 80).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
          <button className="btn btn-primary btn-add" onClick={handleAddToCart}>
            <FiShoppingCart /> add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
