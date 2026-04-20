import React, { useState, useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import SortDropdown from '../components/SortDropdown';
import { fetchCategories } from '../services/api';
import './Products.css';

const Products = () => {
  const { products, loading, error } = useProducts();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortMethod, setSortMethod] = useState('default');

  // Fetch categories on mount
  useEffect(() => {
    const getCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };
    getCategories();
  }, []);

  // Filter and Sort Logic
  let filteredProducts = products || [];

  // 1. Filter by category
  if (selectedCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
  }

  // 2. Filter by search term
  if (searchTerm) {
    filteredProducts = filteredProducts.filter(p => 
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // 3. Sort
  if (sortMethod === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortMethod === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortMethod === 'rating') {
    filteredProducts.sort((a, b) => b.rating.rate - a.rating.rate);
  }

  return (
    <div className="page page-wrapper bg-gray">
      <div className="container py-4">
        <h1 className="page-title">Explore Products</h1>
        
        <div className="products-layout">
          {/* Sidebar */}
          <aside className="products-sidebar">
            <Filters 
              categories={categories} 
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory} 
            />
          </aside>
          
          {/* Main Content */}
          <main className="products-main">
            <div className="products-toolbar">
              <SearchBar onSearch={setSearchTerm} />
              <SortDropdown value={sortMethod} onChange={setSortMethod} />
            </div>

            {loading ? (
              <div className="loading-spinner">Loading products...</div>
            ) : error ? (
              <div className="error-msg">{error}</div>
            ) : filteredProducts.length === 0 ? (
              <div className="empty-state">No products found. Try a different search.</div>
            ) : (
              <ProductGrid>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ProductGrid>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;
