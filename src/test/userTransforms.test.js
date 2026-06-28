import { describe, expect, it } from 'vitest';
import { mapApiUser, splitFullName } from '../utils/helpers';
import { validateUserForm } from '../utils/validators';
import { matchesFilters, matchesSearch, paginateUsers, sortUsers } from '../utils/userTransforms';

const users = [
  { id: 2, firstName: 'Ada', lastName: 'Lovelace', email: 'ada@example.com', department: 'Engineering' },
  { id: 1, firstName: 'Grace', lastName: 'Hopper', email: 'grace@example.com', department: 'Product' },
  { id: 3, firstName: 'Katherine', lastName: 'Johnson', email: 'kat@example.com', department: 'Engineering' }
];

describe('user helper functions', () => {
  it('splits a full name into first and last name fields', () => {
    expect(splitFullName('Leanne Graham')).toEqual({ firstName: 'Leanne', lastName: 'Graham' });
    expect(splitFullName('Clementina DuBuque Smith')).toEqual({
      firstName: 'Clementina',
      lastName: 'DuBuque Smith'
    });
  });

  it('maps JSONPlaceholder users into dashboard users', () => {
    expect(mapApiUser({ id: 7, name: 'Kurtis Weissnat', email: 'kurtis@example.com' }, 0)).toMatchObject({
      id: 7,
      firstName: 'Kurtis',
      lastName: 'Weissnat',
      email: 'kurtis@example.com'
    });
  });

  it('validates required fields and email format', () => {
    expect(validateUserForm({ firstName: '', lastName: '', email: 'bad', department: '' })).toEqual({
      firstName: 'First name is required.',
      lastName: 'Last name is required.',
      email: 'Enter a valid email address.',
      department: 'Department is required.'
    });
  });
});

describe('user list transforms', () => {
  it('searches across user fields', () => {
    expect(users.filter((user) => matchesSearch(user, 'grace'))).toHaveLength(1);
    expect(users.filter((user) => matchesSearch(user, 'engineering'))).toHaveLength(2);
  });

  it('filters by targeted field values', () => {
    expect(
      users.filter((user) =>
        matchesFilters(user, { firstName: '', lastName: 'son', email: '', department: 'Engineering' })
      )
    ).toEqual([users[2]]);
  });

  it('sorts ids numerically and names lexicographically', () => {
    expect(sortUsers(users, { field: 'id', direction: 'asc' }).map((user) => user.id)).toEqual([1, 2, 3]);
    expect(sortUsers(users, { field: 'firstName', direction: 'desc' }).map((user) => user.firstName)).toEqual([
      'Katherine',
      'Grace',
      'Ada'
    ]);
  });

  it('paginates user lists', () => {
    expect(paginateUsers(users, 2, 2)).toEqual([users[2]]);
  });
});
