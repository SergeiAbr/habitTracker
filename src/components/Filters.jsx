function Filters({ filter, filters, onFilterChange }) {
  return (
    <div className="filters" role="tablist" aria-label="Фильтры привычек">
      {filters.map((item) => (
        <button
          key={item}
          type="button"
          className={item === filter ? 'filter-pill active' : 'filter-pill'}
          onClick={() => onFilterChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

export default Filters
