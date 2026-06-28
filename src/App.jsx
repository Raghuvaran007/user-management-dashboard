import { useMemo, useState } from 'react';
import ConfirmDelete from './components/ConfirmDelete';
import FilterPopup from './components/FilterPopup';
import Header from './components/Header';
import Pagination from './components/Pagination';
import SearchBar from './components/SearchBar';
import UserForm from './components/UserForm';
import UserTable from './components/UserTable';
import { useUsers } from './hooks/useUsers';
import { EMPTY_FILTERS } from './utils/constants';
import { matchesFilters, matchesSearch, paginateUsers, sortUsers } from './utils/userTransforms';

export default function App() {
  const { users, isLoading, error, notice, addUser, editUser, removeUser, clearMessages } = useUsers();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [formState, setFormState] = useState({ isOpen: false, mode: 'add', user: null });
  const [userToDelete, setUserToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [sortConfig, setSortConfig] = useState({ field: 'id', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const processedUsers = useMemo(() => {
    const filteredUsers = users
      .filter((user) => matchesSearch(user, searchQuery))
      .filter((user) => matchesFilters(user, filters));

    return sortUsers(filteredUsers, sortConfig);
  }, [filters, searchQuery, sortConfig, users]);

  const totalPages = Math.max(1, Math.ceil(processedUsers.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const visibleUsers = paginateUsers(processedUsers, safeCurrentPage, pageSize);

  const openAddForm = () => {
    clearMessages();
    setFormState({ isOpen: true, mode: 'add', user: null });
  };

  const openEditForm = (user) => {
    clearMessages();
    setFormState({ isOpen: true, mode: 'edit', user });
  };

  const closeForm = () => {
    setFormState({ isOpen: false, mode: 'add', user: null });
  };

  const handleSort = (field) => {
    setSortConfig((current) => ({
      field,
      direction: current.field === field && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSearch = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const applyFilters = (nextFilters) => {
    setFilters(nextFilters);
    setCurrentPage(1);
    setIsFilterOpen(false);
  };

  const handlePageSizeChange = (nextPageSize) => {
    setPageSize(nextPageSize);
    setCurrentPage(1);
  };

  const handleFormSubmit = (formData) => {
    return formState.mode === 'edit'
      ? editUser(formState.user.id, formData)
      : addUser(formData);
  };

  const handleConfirmDelete = async (id) => {
    setIsDeleting(true);
    const succeeded = await removeUser(id);
    setIsDeleting(false);

    if (succeeded) {
      setUserToDelete(null);
    }
  };

  return (
    <main className="app-shell">
      <Header totalUsers={users.length} onAddUser={openAddForm} />

      {(error || notice) && (
        <div className={error ? 'alert error-alert' : 'alert success-alert'} role="status">
          {error || notice}
        </div>
      )}

      <SearchBar
        value={searchQuery}
        onChange={handleSearch}
        onOpenFilters={() => setIsFilterOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      <UserTable
        users={visibleUsers}
        sortConfig={sortConfig}
        onSort={handleSort}
        onEdit={openEditForm}
        onDelete={setUserToDelete}
        isLoading={isLoading}
      />

      <Pagination
        currentPage={safeCurrentPage}
        pageSize={pageSize}
        totalItems={processedUsers.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
      />

      <FilterPopup
        isOpen={isFilterOpen}
        filters={filters}
        onApply={applyFilters}
        onClose={() => setIsFilterOpen(false)}
      />

      <UserForm
        isOpen={formState.isOpen}
        mode={formState.mode}
        user={formState.user}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDelete
        user={userToDelete}
        onCancel={() => setUserToDelete(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />
    </main>
  );
}
