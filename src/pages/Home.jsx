import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const { products, loading } = useProducts();
  const featuredProducts = products ? products.slice(0, 4) : [];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-content"
          >
            <h1 className="hero-title">curated essentials.</h1>
            <p className="hero-subtitle">
              find exactly what you need. strictly good stuff, zero noise.
            </p>
            <Link to="/products" className="btn btn-primary hero-btn">
              explore collection <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section container">
        <div className="section-header">
          <h2 className="section-title">latest drops.</h2>
          <Link to="/products" className="view-all-link">view all <FiArrowRight /></Link>
        </div>
        
        {loading ? (
          <div className="loading-spinner">loading...</div>
        ) : (
          <ProductGrid>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductGrid>
        )}
      </section>
    </div>
  );
};

export default Home;
