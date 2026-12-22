import { useState } from 'react';

const EMPTY_FORM = {
  employeeId: '',
  name: '',
  department: 'Engineering',
  gender: 'Male',
  phone: '',
  localAddress: '',
  permanentAddress: '',
};

function EmployeeFormModal({
  initialEmployee,
  existingEmployees,
  departments,
  genders,
  onSave,
  onClose,
}) {
  const isEditing = Boolean(initialEmployee);
  const [formData, setFormData] = useState(() =>
    initialEmployee
      ? {
          employeeId: initialEmployee.employeeId,
          name: initialEmployee.name,
          department: initialEmployee.department,
          gender: initialEmployee.gender,
          phone: initialEmployee.phone,
          localAddress: initialEmployee.localAddress,
          permanentAddress: initialEmployee.permanentAddress,
        }
      : { ...EMPTY_FORM }
  );
  const [sameAsLocal, setSameAsLocal] = useState(() =>
    Boolean(
      initialEmployee &&
        initialEmployee.localAddress === initialEmployee.permanentAddress
    )
  );
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'localAddress' && sameAsLocal) {
        next.permanentAddress = value;
      }
      return next;
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSameToggle = (event) => {
    const checked = event.target.checked;
    setSameAsLocal(checked);
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        permanentAddress: prev.localAddress,
      }));
      if (errors.permanentAddress) {
        setErrors((prev) => ({ ...prev, permanentAddress: '' }));
      }
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedId = formData.employeeId.trim();
    const trimmedName = formData.name.trim();
    const digitsOnlyPhone = formData.phone.replace(/\D/g, '');

    if (!trimmedId) {
      nextErrors.employeeId = 'Employee ID is required.';
    } else {
      const duplicate = existingEmployees.some(
        (emp) =>
          emp.employeeId.toLowerCase() === trimmedId.toLowerCase() &&
          emp.id !== initialEmployee?.id
      );
      if (duplicate) {
        nextErrors.employeeId = 'This Employee ID already exists.';
      }
    }

    if (!trimmedName) {
      nextErrors.name = 'Full name is required.';
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (digitsOnlyPhone.length < 10) {
      nextErrors.phone = 'Enter at least 10 digits.';
    }

    if (!formData.localAddress.trim()) {
      nextErrors.localAddress = 'Local address is required.';
    }

    if (!formData.permanentAddress.trim()) {
      nextErrors.permanentAddress = 'Permanent address is required.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      id: initialEmployee ? initialEmployee.id : `emp-${Date.now()}`,
      employeeId: formData.employeeId.trim().toUpperCase(),
      name: formData.name.trim(),
      department: formData.department,
      gender: formData.gender,
      phone: formData.phone.trim(),
      localAddress: formData.localAddress.trim(),
      permanentAddress: formData.permanentAddress.trim(),
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="employee-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 id="employee-modal-title">
              {isEditing ? 'Edit Employee Details' : 'Add New Employee'}
            </h2>
            <p className="modal-subtitle">
              {isEditing
                ? `Updating record for ${initialEmployee.employeeId}`
                : 'Fill in all required fields to register an employee.'}
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close dialog"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="emp-id">Employee ID *</label>
              <input
                id="emp-id"
                name="employeeId"
                type="text"
                placeholder="e.g. HS-108"
                value={formData.employeeId}
                onChange={handleChange}
                className={errors.employeeId ? 'input-error' : ''}
              />
              {errors.employeeId && (
                <span className="error-text">{errors.employeeId}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="emp-name">Full Name *</label>
              <input
                id="emp-name"
                name="name"
                type="text"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="emp-dept">Department Name *</label>
              <select
                id="emp-dept"
                name="department"
                value={formData.department}
                onChange={handleChange}
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="emp-gender">Gender *</label>
              <select
                id="emp-gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                {genders.map((gender) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="emp-phone">Phone Number *</label>
              <input
                id="emp-phone"
                name="phone"
                type="tel"
                placeholder="e.g. 9830012345"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && (
                <span className="error-text">{errors.phone}</span>
              )}
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="emp-local">Local Address *</label>
              <textarea
                id="emp-local"
                name="localAddress"
                rows="2"
                placeholder="Current residential address"
                value={formData.localAddress}
                onChange={handleChange}
                className={errors.localAddress ? 'input-error' : ''}
              />
              {errors.localAddress && (
                <span className="error-text">{errors.localAddress}</span>
              )}
            </div>

            <div className="form-field form-field-full">
              <div className="label-row">
                <label htmlFor="emp-permanent">Permanent Address *</label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={sameAsLocal}
                    onChange={handleSameToggle}
                  />
                  Same as local address
                </label>
              </div>
              <textarea
                id="emp-permanent"
                name="permanentAddress"
                rows="2"
                placeholder="Permanent home address"
                value={formData.permanentAddress}
                onChange={handleChange}
                disabled={sameAsLocal}
                className={errors.permanentAddress ? 'input-error' : ''}
              />
              {errors.permanentAddress && (
                <span className="error-text">{errors.permanentAddress}</span>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Save Changes' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeFormModal;
