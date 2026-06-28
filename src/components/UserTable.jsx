const SORTABLE_COLUMNS = [
  { field: 'id', label: 'ID' },
  { field: 'firstName', label: 'First Name' },
  { field: 'lastName', label: 'Last Name' },
  { field: 'email', label: 'Email' },
  { field: 'department', label: 'Department' }
];

export default function UserTable({ users, sortConfig, onSort, onEdit, onDelete, isLoading }) {
  if (isLoading) {
    return <div className="state-panel">Loading users...</div>;
  }

  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            {SORTABLE_COLUMNS.map((column) => {
              const isActive = sortConfig.field === column.field;
              const direction = isActive && sortConfig.direction === 'asc' ? 'up' : 'down';

              return (
                <th key={column.field}>
                  <button type="button" className="sort-button" onClick={() => onSort(column.field)}>
                    {column.label}
                    <span aria-hidden="true">{isActive ? direction === 'up' ? ' ↑' : ' ↓' : ''}</span>
                  </button>
                </th>
              );
            })}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length ? (
            users.map((user) => (
              <tr key={user.id}>
                <td data-label="ID">{user.id}</td>
                <td data-label="First Name">{user.firstName}</td>
                <td data-label="Last Name">{user.lastName}</td>
                <td data-label="Email">{user.email}</td>
                <td data-label="Department">{user.department}</td>
                <td data-label="Actions">
                  <div className="row-actions">
                    <button className="secondary-button small" type="button" onClick={() => onEdit(user)}>
                      Edit
                    </button>
                    <button className="danger-button small" type="button" onClick={() => onDelete(user)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="empty-cell" colSpan="6">
                No users match the current search or filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
