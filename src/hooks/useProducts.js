import { useState, useEffect } from 'react';
import { fetchProducts } from '../services/api';

/**
 * Custom Hook: useProducts
 * Purpose: Fetches and provides the product list, loading state, and any errors.
 * This keeps our frontend components clean!
 */
export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // We define an async function inside useEffect to handle the Promise from fetchProducts
    const getProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch products. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false); // Called whether it succeeds or fails
      }
    };

    getProducts();
  }, []); // Empty dependency array means this runs only once when component mounts

  return { products, loading, error };
};
