function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function getDeptClass(department) {
  const key = department.toLowerCase().replace(/\s+/g, '-');
  return `dept-pill dept-${key}`;
}

function EmployeeList({
  employees,
  viewMode,
  onEdit,
  onDelete,
  hasActiveFilters,
  onResetFilters,
  onAddClick,
}) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matching employees found</h3>
        {hasActiveFilters ? (
          <>
            <p>
              Try adjusting your search query or switching the department
              filter.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onResetFilters}
            >
              Clear Filters
            </button>
          </>
        ) : (
          <>
            <p>The directory is currently empty. Add your first employee record.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onAddClick}
            >
              Add Employee
            </button>
          </>
        )}
      </div>
    );
  }

  if (viewMode === 'cards') {
    return (
      <div className="employee-grid">
        {employees.map((employee) => (
          <article key={employee.id} className="emp-card">
            <div className="emp-card-head">
              <div className="emp-identity">
                <span className="emp-avatar" aria-hidden="true">
                  {getInitials(employee.name)}
                </span>
                <div>
                  <h3 className="emp-name">{employee.name}</h3>
                  <p className="emp-id">{employee.employeeId}</p>
                </div>
              </div>
              <span className={getDeptClass(employee.department)}>
                {employee.department}
              </span>
            </div>

            <dl className="emp-meta">
              <div>
                <dt>Gender</dt>
                <dd>{employee.gender}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd className="mono">{employee.phone}</dd>
              </div>
              <div>
                <dt>Local Address</dt>
                <dd>{employee.localAddress}</dd>
              </div>
              <div>
                <dt>Permanent Address</dt>
                <dd>{employee.permanentAddress}</dd>
              </div>
            </dl>

            <div className="emp-card-actions">
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                aria-label={`Edit ${employee.name}`}
                onClick={() => onEdit(employee)}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn btn-sm btn-danger-outline"
                aria-label={`Delete ${employee.name}`}
                onClick={() => onDelete(employee)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div
      className="table-wrapper"
      role="region"
      aria-label="Employee table"
      tabIndex={0}
    >
      <table className="emp-table" aria-label="Employees">
        <thead>
          <tr>
            <th scope="col">Employee</th>
            <th scope="col">ID</th>
            <th scope="col">Department</th>
            <th scope="col">Gender</th>
            <th scope="col">Phone</th>
            <th scope="col">Local Address</th>
            <th scope="col">Permanent Address</th>
            <th scope="col" className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>
                <div className="table-name-cell">
                  <span className="emp-avatar emp-avatar-sm" aria-hidden="true">
                    {getInitials(employee.name)}
                  </span>
                  <span className="emp-name-text">{employee.name}</span>
                </div>
              </td>
              <td className="mono nowrap">{employee.employeeId}</td>
              <td className="nowrap">
                <span className={getDeptClass(employee.department)}>
                  {employee.department}
                </span>
              </td>
              <td className="nowrap">{employee.gender}</td>
              <td className="mono nowrap">{employee.phone}</td>
              <td className="address-cell">{employee.localAddress}</td>
              <td className="address-cell">{employee.permanentAddress}</td>
              <td className="col-actions">
                <div className="row-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    aria-label={`Edit ${employee.name}`}
                    onClick={() => onEdit(employee)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger-outline"
                    aria-label={`Delete ${employee.name}`}
                    onClick={() => onDelete(employee)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
