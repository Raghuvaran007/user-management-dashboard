export default function ConfirmDelete({ user, onCancel, onConfirm, isDeleting }) {
  if (!user) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-panel compact-modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
        <div className="modal-header">
          <h2 id="delete-title">Delete user</h2>
          <button className="icon-button" type="button" onClick={onCancel} aria-label="Close delete confirmation">
            x
          </button>
        </div>
        <p className="confirm-copy">
          Are you sure you want to delete <strong>{user.firstName} {user.lastName}</strong>? This action will remove
          the user from the current dashboard view.
        </p>
        <div className="modal-actions">
          <button className="secondary-button" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="danger-button" type="button" onClick={() => onConfirm(user.id)} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete User'}
          </button>
        </div>
      </section>
    </div>
  );
}
