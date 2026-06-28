export default function SearchBar({ value, onChange, onOpenFilters, activeFilterCount }) {
  return (
    <section className="toolbar" aria-label="User search and filters">
      <label className="search-field">
        <span>Search</span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search ID, name, email, or department"
        />
      </label>
      <button className="secondary-button" type="button" onClick={onOpenFilters}>
        Filters{activeFilterCount ? ` (${activeFilterCount})` : ''}
      </button>
    </section>
  );
}
