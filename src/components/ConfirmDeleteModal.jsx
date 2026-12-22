import { useRef } from 'react';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility.js';

function ConfirmDeleteModal({ employee, onConfirm, onCancel }) {
  const panelRef = useRef(null);
  const cancelBtnRef = useRef(null);
  const startedOnBackdropRef = useRef(false);

  useDialogAccessibility({
    panelRef,
    onClose: onCancel,
    initialFocusRef: cancelBtnRef,
  });

  return (
    <div
      className="modal-backdrop"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-desc"
      onMouseDown={(event) => {
        startedOnBackdropRef.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (startedOnBackdropRef.current && event.target === event.currentTarget) {
          onCancel();
        }
        startedOnBackdropRef.current = false;
      }}
    >
      <div ref={panelRef} className="modal-panel modal-panel-sm">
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

        <div id="delete-modal-desc" className="modal-body-text">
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
          <button
            ref={cancelBtnRef}
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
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
