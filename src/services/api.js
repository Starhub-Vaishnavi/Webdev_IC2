import axios from 'axios';

// We use the FakeStoreAPI to get dummy products
const API_BASE_URL = 'https://fakestoreapi.com/products';

/**
 * Service to interact with the Fake Store API.
 * Abstracting this into a separate file keeps our components clean.
 */

// 1. Fetch all products
export const fetchProducts = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data; // The API returns an array of product objects
};

// 2. Fetch a single product details by integer ID
export const fetchProductById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
};

// 3. Fetch all category strings
export const fetchCategories = async () => {
  const response = await axios.get(`${API_BASE_URL}/categories`);
  return response.data;
};
