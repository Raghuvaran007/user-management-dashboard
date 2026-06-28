import { useCallback, useEffect, useState } from 'react';
import { createUser, deleteUser, getUsers, updateUser } from '../api/userService';
import { buildApiPayload, getNextLocalId, mapApiUser } from '../utils/helpers';

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const clearMessages = () => {
    setError('');
    setNotice('');
  };

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await getUsers();
      setUsers(response.data.map(mapApiUser));
    } catch {
      setError('Unable to fetch active users. Please verify your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const addUser = async (formData) => {
    clearMessages();

    try {
      const payload = buildApiPayload(formData);
      const response = await createUser(payload);
      const createdUser = {
        ...formData,
        id: response.data.id || getNextLocalId(users)
      };

      setUsers((currentUsers) => [createdUser, ...currentUsers]);
      setNotice('User added successfully.');
      return true;
    } catch {
      setError('Could not add the user right now. Please try again.');
      return false;
    }
  };

  const editUser = async (id, formData) => {
    clearMessages();

    try {
      await updateUser(id, buildApiPayload({ ...formData, id }));
      setUsers((currentUsers) =>
        currentUsers.map((user) => (user.id === id ? { ...formData, id } : user))
      );
      setNotice('User updated successfully.');
      return true;
    } catch {
      setError('Could not save the user changes. Please try again.');
      return false;
    }
  };

  const removeUser = async (id) => {
    clearMessages();

    try {
      await deleteUser(id);
      setUsers((currentUsers) => currentUsers.filter((user) => user.id !== id));
      setNotice('User deleted successfully.');
      return true;
    } catch {
      setError('Could not delete the user. Please try again.');
      return false;
    }
  };

  return {
    users,
    isLoading,
    error,
    notice,
    clearMessages,
    fetchUsers,
    addUser,
    editUser,
    removeUser
  };
}
