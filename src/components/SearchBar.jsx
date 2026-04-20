import React, { useState, useEffect } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { useDebounce } from '../hooks/useDebounce';
import './SearchBar.css';

/**
 * SearchBar Component
 * Purpose: Captures user input, debounces it, and sends the final string to parent component.
 */
const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // We use our custom hook to delay the search term update by 500ms
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // When debounced value changes, trigger the onSearch callback passed from parent
  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);

  const handleClear = () => {
    setSearchTerm('');
  };

  return (
    <div className="search-bar">
      <FiSearch className="search-icon" />
      <input
        type="text"
        placeholder="Search for products (e.g. jacket)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      {searchTerm && (
        <button onClick={handleClear} className="search-clear">
          <FiX />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
