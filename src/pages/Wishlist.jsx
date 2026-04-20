import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { useWishlist } from '../hooks/useWishlist';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="page page-wrapper bg-gray">
        <div className="container py-4 text-center empty-cart-container">
          <FiHeart className="empty-cart-icon" />
          <h2 className="empty-cart-title">Your wishlist is empty</h2>
          <p className="empty-cart-text">Save items you like and they will appear here.</p>
          <Link to="/products" className="btn btn-primary">
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-wrapper bg-gray">
      <div className="container py-4">
        <h1 className="page-title">My Wishlist</h1>
        <ProductGrid>
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      </div>
    </div>
  );
};

export default Wishlist;
