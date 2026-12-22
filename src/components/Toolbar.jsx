function Toolbar({
  searchQuery,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  departments,
  viewMode,
  onViewModeChange,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section className="toolbar" aria-label="Search and filter controls">
      <div className="search-field">
        <label htmlFor="employee-search" className="sr-only">
          Search employees
        </label>
        <svg
          className="search-icon"
          viewBox="0 0 20 20"
          width="17"
          height="17"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="m13.5 13.5 4 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <input
          id="employee-search"
          type="search"
          placeholder="Search by name, ID, phone, department, or address..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="toolbar-controls">
        <div className="filter-group">
          <label htmlFor="department-filter" className="filter-label">
            Department
          </label>
          <select
            id="department-filter"
            value={selectedDepartment}
            onChange={(event) => onDepartmentChange(event.target.value)}
          >
            <option value="All">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="view-switch" role="group" aria-label="Layout view">
          <button
            type="button"
            className={viewMode === 'table' ? 'switch-btn active' : 'switch-btn'}
            aria-pressed={viewMode === 'table'}
            onClick={() => onViewModeChange('table')}
          >
            Table
          </button>
          <button
            type="button"
            className={viewMode === 'cards' ? 'switch-btn active' : 'switch-btn'}
            aria-pressed={viewMode === 'cards'}
            onClick={() => onViewModeChange('cards')}
          >
            Cards
          </button>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onResetFilters}
          >
            Reset
          </button>
        )}
      </div>
    </section>
  );
}

export default Toolbar;
