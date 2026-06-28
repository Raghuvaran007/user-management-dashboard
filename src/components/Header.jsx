export default function Header({ totalUsers, onAddUser }) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Admin Console</p>
        <h1>User Management Dashboard</h1>
        <p className="subtitle">Manage user records from the JSONPlaceholder mock API.</p>
      </div>
      <div className="header-actions">
        <span className="stat-pill">{totalUsers} total users</span>
        <button className="primary-button" type="button" onClick={onAddUser}>
          + Add User
        </button>
      </div>
    </header>
  );
}
