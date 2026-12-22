import { useState } from 'react';
import Header from './components/Header.jsx';
import Toolbar from './components/Toolbar.jsx';
import EmployeeList from './components/EmployeeList.jsx';
import EmployeeFormModal from './components/EmployeeFormModal.jsx';
import ConfirmDeleteModal from './components/ConfirmDeleteModal.jsx';
import {
  DEPARTMENTS,
  GENDERS,
  INITIAL_EMPLOYEES,
} from './data/employees.js';

function App() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [viewMode, setViewMode] = useState('table');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deletingEmployee, setDeletingEmployee] = useState(null);
  const [notice, setNotice] = useState('');

  const showNotice = (message) => {
    setNotice(message);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEmployees = employees.filter((emp) => {
    const matchesDepartment =
      selectedDepartment === 'All' || emp.department === selectedDepartment;
    if (!matchesDepartment) return false;
    if (!normalizedQuery) return true;

    return [
      emp.name,
      emp.employeeId,
      emp.department,
      emp.gender,
      emp.phone,
      emp.localAddress,
      emp.permanentAddress,
    ].some((field) => field.toLowerCase().includes(normalizedQuery));
  });

  const activeDepartmentCount = new Set(
    employees.map((emp) => emp.department)
  ).size;
  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedDepartment !== 'All';

  const handleOpenAdd = () => {
    setEditingEmployee(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingEmployee(null);
  };

  const handleSaveEmployee = (employeeData) => {
    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((emp) => (emp.id === employeeData.id ? employeeData : emp))
      );
      showNotice(`Updated ${employeeData.name} (${employeeData.employeeId}).`);
    } else {
      setEmployees((prev) => {
        if (
          prev.some(
            (emp) =>
              emp.employeeId.toLowerCase() ===
              employeeData.employeeId.toLowerCase()
          )
        ) {
          return prev;
        }
        return [employeeData, ...prev];
      });
      showNotice(`Added ${employeeData.name} (${employeeData.employeeId}).`);
    }
    handleCloseForm();
  };

  const handleConfirmDelete = () => {
    if (!deletingEmployee) return;
    setEmployees((prev) =>
      prev.filter((emp) => emp.id !== deletingEmployee.id)
    );
    showNotice(
      `Removed ${deletingEmployee.name} (${deletingEmployee.employeeId}).`
    );
    setDeletingEmployee(null);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDepartment('All');
  };

  return (
    <div className="app-shell">
      <Header
        totalCount={employees.length}
        filteredCount={filteredEmployees.length}
        departmentCount={activeDepartmentCount}
        onAddClick={handleOpenAdd}
      />

      <main className="container main-content">
        <div role="status" aria-live="polite">
          {notice && (
            <div className="status-banner">
              <span>{notice}</span>
              <button
                type="button"
                className="banner-dismiss"
                aria-label="Dismiss notification"
                onClick={() => setNotice('')}
              >
                &times;
              </button>
            </div>
          )}
        </div>

        <Toolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedDepartment={selectedDepartment}
          onDepartmentChange={setSelectedDepartment}
          departments={DEPARTMENTS}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />

        <div className="results-bar">
          <p>
            Showing <strong>{filteredEmployees.length}</strong> of{' '}
            <strong>{employees.length}</strong> employees
            {selectedDepartment !== 'All' && (
              <>
                {' '}
                in <strong>{selectedDepartment}</strong>
              </>
            )}
          </p>
        </div>

        <EmployeeList
          employees={filteredEmployees}
          viewMode={viewMode}
          onEdit={handleOpenEdit}
          onDelete={setDeletingEmployee}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
          onAddClick={handleOpenAdd}
        />
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            Hooghly Systems Employee Directory &middot; Managed in-memory with
            React <code>useState</code>
          </p>
        </div>
      </footer>

      {isFormOpen && (
        <EmployeeFormModal
          initialEmployee={editingEmployee}
          existingEmployees={employees}
          departments={DEPARTMENTS}
          genders={GENDERS}
          onSave={handleSaveEmployee}
          onClose={handleCloseForm}
        />
      )}

      {deletingEmployee && (
        <ConfirmDeleteModal
          employee={deletingEmployee}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingEmployee(null)}
        />
      )}
    </div>
  );
}

export default App;
