export function matchesSearch(user, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  return [user.id, user.firstName, user.lastName, user.email, user.department]
    .join(' ')
    .toLowerCase()
    .includes(normalizedQuery);
}

export function matchesFilters(user, filters) {
  return Object.entries(filters).every(([field, value]) => {
    const normalizedValue = value.trim().toLowerCase();

    if (!normalizedValue) {
      return true;
    }

    return String(user[field] || '').toLowerCase().includes(normalizedValue);
  });
}

export function sortUsers(users, sortConfig) {
  const { field, direction } = sortConfig;

  return [...users].sort((a, b) => {
    const valueA = String(a[field] ?? '').toLowerCase();
    const valueB = String(b[field] ?? '').toLowerCase();

    if (field === 'id') {
      return direction === 'asc'
        ? Number(a.id) - Number(b.id)
        : Number(b.id) - Number(a.id);
    }

    return direction === 'asc'
      ? valueA.localeCompare(valueB)
      : valueB.localeCompare(valueA);
  });
}

export function paginateUsers(users, currentPage, pageSize) {
  const startIndex = (currentPage - 1) * pageSize;
  return users.slice(startIndex, startIndex + pageSize);
}
