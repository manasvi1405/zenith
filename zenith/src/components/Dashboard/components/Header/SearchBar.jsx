// components/Header/SearchBar.jsx
import React from 'react';

const SearchBar = () => {
  return (
    <div className="search-container">
      <input 
        type="text" 
        placeholder="Search..." 
        className="search-input-header_" 
      />
      <button className="search-button">
        <i className="search-icon">🔍</i>
      </button>
    </div>
  );
};

export default SearchBar;