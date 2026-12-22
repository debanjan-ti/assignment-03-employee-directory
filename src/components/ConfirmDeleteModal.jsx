function ConfirmDeleteModal({ employee, onConfirm, onCancel }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div className="modal-panel modal-panel-sm">
        <div className="modal-header">
          <h2 id="delete-modal-title">Delete Employee Record</h2>
          <button
            type="button"
            className="modal-close"
            aria-label="Close dialog"
            onClick={onCancel}
          >
            &times;
          </button>
        </div>

        <div className="modal-body-text">
          <p>
            Are you sure you want to remove <strong>{employee.name}</strong> (
            <span className="mono">{employee.employeeId}</span>) from the
            directory?
          </p>
          <p className="muted-note">
            This action removes the employee from the current session state.
          </p>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Delete Record
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal;
