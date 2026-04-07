function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <label className="search-field">
      Поиск
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Искать по названию или категории"
      />
    </label>
  )
}

export default SearchBar
