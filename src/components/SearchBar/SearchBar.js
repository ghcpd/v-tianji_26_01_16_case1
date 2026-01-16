import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
// import { debounce } from 'lodash'; // Commented out, using custom debounce instead

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function SearchBar() {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = debounce((searchQuery) => {
    // TODO: Implement search functionality
    // Should this use Redux or local state?
    // Some components use Redux for search, others use local state
    console.log('Searching for:', searchQuery);
  }, 300);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    handleSearch(value);
  };

  return (
    <div style={{ marginBottom: '16px' }}>
      <input
        type="text"
        placeholder="Search tasks..."
        value={query}
        onChange={handleChange}
        style={{
          width: '100%',
          padding: '8px 12px',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontSize: '14px',
        }}
      />
    </div>
  );
}

export default SearchBar;
