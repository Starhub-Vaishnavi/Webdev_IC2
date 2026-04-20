import React from 'react';
import './ProductGrid.css';

/**
 * ProductGrid Component
 * Purpose: A reusable wrapper that places its children (ProductCards) in a responsive grid.
 */
const ProductGrid = ({ children }) => {
  return (
    <div className="product-grid">
      {children}
    </div>
  );
};

export default ProductGrid;
