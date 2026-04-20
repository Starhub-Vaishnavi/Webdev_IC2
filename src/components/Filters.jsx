import React from 'react';
import './Filters.css';

/**
 * Filters Component
 * Renders category buttons to filter products.
 */
const Filters = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="filters-container">
      <h3 className="filters-title">Categories</h3>
      <div className="category-list">
        <button
          className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => onSelectCategory('all')}
        >
          All Products
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filters;
