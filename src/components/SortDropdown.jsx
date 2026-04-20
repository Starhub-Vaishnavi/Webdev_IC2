import React from 'react';
import './SortDropdown.css';

/**
 * SortDropdown Component
 * Lets user choose how to sort products.
 */
const SortDropdown = ({ value, onChange }) => {
  return (
    <div className="sort-dropdown">
      <label htmlFor="sortLabel" className="sort-label">Sort by:</label>
      <select 
        id="sortLabel"
        className="sort-select" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="default">Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
    </div>
  );
};

export default SortDropdown;
