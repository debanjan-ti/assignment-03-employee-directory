import { useRef, useState } from 'react';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility.js';

const EMPTY_FORM = {
  employeeId: '',
  name: '',
  department: 'Engineering',
  gender: 'Male',
  phone: '',
  localAddress: '',
  permanentAddress: '',
};

const PHONE_CHAR_REGEX = /^[+\d\s().-]+$/;

function createRecordId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `emp-${crypto.randomUUID()}`;
  }
  return `emp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function EmployeeFormModal({
  initialEmployee,
  existingEmployees,
  departments,
  genders,
  onSave,
  onClose,
}) {
  const isEditing = Boolean(initialEmployee);
  const panelRef = useRef(null);
  const firstInputRef = useRef(null);
  const startedOnBackdropRef = useRef(false);
  const submittingRef = useRef(false);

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
  // Default false when editing so updating localAddress doesn't silently overwrite permanentAddress
  const [sameAsLocal, setSameAsLocal] = useState(false);
  const [errors, setErrors] = useState({});

  useDialogAccessibility({
    panelRef,
    onClose,
    initialFocusRef: firstInputRef,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'localAddress' && sameAsLocal) {
        next.permanentAddress = value;
      }
      return next;
    });

    setErrors((prev) => {
      const next = { ...prev };
      if (next[name]) next[name] = '';
      if (name === 'localAddress' && sameAsLocal && next.permanentAddress) {
        next.permanentAddress = '';
      }
      return next;
    });
  };

  const handleSameToggle = (event) => {
    const checked = event.target.checked;
    setSameAsLocal(checked);
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        permanentAddress: prev.localAddress,
      }));
      setErrors((prev) =>
        prev.permanentAddress ? { ...prev, permanentAddress: '' } : prev
      );
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedId = formData.employeeId.trim();
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const digitsOnlyPhone = trimmedPhone.replace(/\D/g, '');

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

    if (!trimmedPhone) {
      nextErrors.phone = 'Phone number is required.';
    } else if (
      !PHONE_CHAR_REGEX.test(trimmedPhone) ||
      digitsOnlyPhone.length < 10 ||
      digitsOnlyPhone.length > 15
    ) {
      nextErrors.phone = 'Enter a valid phone number (10–15 digits).';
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
    if (submittingRef.current) return;

    const validationErrors = validate();
    const errorKeys = Object.keys(validationErrors);
    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      const firstFieldName = errorKeys[0];
      const fieldEl = panelRef.current?.querySelector(`[name="${firstFieldName}"]`);
      fieldEl?.focus();
      return;
    }

    submittingRef.current = true;
    onSave({
      id: initialEmployee ? initialEmployee.id : createRecordId(),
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
      onMouseDown={(event) => {
        startedOnBackdropRef.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (startedOnBackdropRef.current && event.target === event.currentTarget) {
          onClose();
        }
        startedOnBackdropRef.current = false;
      }}
    >
      <div ref={panelRef} className="modal-panel">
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
                ref={firstInputRef}
                id="emp-id"
                name="employeeId"
                type="text"
                aria-required="true"
                aria-invalid={Boolean(errors.employeeId)}
                aria-describedby={errors.employeeId ? 'err-employeeId' : undefined}
                placeholder="e.g. HS-108"
                value={formData.employeeId}
                onChange={handleChange}
                className={errors.employeeId ? 'input-error' : ''}
              />
              {errors.employeeId && (
                <span id="err-employeeId" className="error-text" role="alert">
                  {errors.employeeId}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="emp-name">Full Name *</label>
              <input
                id="emp-name"
                name="name"
                type="text"
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'err-name' : undefined}
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && (
                <span id="err-name" className="error-text" role="alert">
                  {errors.name}
                </span>
              )}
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
                aria-required="true"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'err-phone' : undefined}
                placeholder="e.g. 9830012345"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && (
                <span id="err-phone" className="error-text" role="alert">
                  {errors.phone}
                </span>
              )}
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="emp-local">Local Address *</label>
              <textarea
                id="emp-local"
                name="localAddress"
                rows="2"
                aria-required="true"
                aria-invalid={Boolean(errors.localAddress)}
                aria-describedby={errors.localAddress ? 'err-localAddress' : undefined}
                placeholder="Current residential address"
                value={formData.localAddress}
                onChange={handleChange}
                className={errors.localAddress ? 'input-error' : ''}
              />
              {errors.localAddress && (
                <span id="err-localAddress" className="error-text" role="alert">
                  {errors.localAddress}
                </span>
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
                aria-required="true"
                aria-invalid={Boolean(errors.permanentAddress)}
                aria-describedby={
                  errors.permanentAddress ? 'err-permanentAddress' : undefined
                }
                placeholder="Permanent home address"
                value={formData.permanentAddress}
                onChange={handleChange}
                disabled={sameAsLocal}
                className={errors.permanentAddress ? 'input-error' : ''}
              />
              {errors.permanentAddress && (
                <span
                  id="err-permanentAddress"
                  className="error-text"
                  role="alert"
                >
                  {errors.permanentAddress}
                </span>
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
