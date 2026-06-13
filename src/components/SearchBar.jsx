import React from 'react'


function SearchBar({ query, onQueryChange, onSearch }) {
  const handleInputChange = (event) => {
    onQueryChange(event.target.value)
  }

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      onSearch()
    }
  }

  return (
    <div className="search-bar">
      <input
      className="search-input"
        type="text"
        value={query}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        placeholder="Search news..., by country, category, or keyword"
      />
      <button className="search-button" onClick={onSearch}>
        Search
      </button>
    </div>
  )
}

export default SearchBar