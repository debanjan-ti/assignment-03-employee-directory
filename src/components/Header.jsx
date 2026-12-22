function Header({
  totalCount,
  filteredCount,
  departmentCount,
  onAddClick,
}) {
  return (
    <header className="app-header">
      <div className="container">
        <div className="header-top">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              HS
            </div>
            <div>
              <p className="brand-company">Hooghly Systems Pvt. Ltd.</p>
              <h1 className="brand-title">Employee Directory</h1>
            </div>
          </div>

          <button type="button" className="btn btn-primary" onClick={onAddClick}>
            <span className="btn-icon" aria-hidden="true">+</span>
            Add Employee
          </button>
        </div>

        <div className="kpi-grid" role="region" aria-label="Employee count summary">
          <div className="kpi-card">
            <span className="kpi-label">Total Employees</span>
            <span className="kpi-value">{totalCount}</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Currently Shown</span>
            <span className="kpi-value">{filteredCount}</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Active Departments</span>
            <span className="kpi-value">{departmentCount}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
