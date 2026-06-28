import { DEPARTMENTS } from './constants';

export function splitFullName(fullName = '') {
  const [firstName = '', ...rest] = fullName.trim().split(/\s+/).filter(Boolean);

  return {
    firstName,
    lastName: rest.join(' ')
  };
}

export function mapApiUser(apiUser, index = 0) {
  const { firstName, lastName } = splitFullName(apiUser.name);

  return {
    id: apiUser.id,
    firstName,
    lastName,
    email: apiUser.email || '',
    department: apiUser.company?.name || DEPARTMENTS[index % DEPARTMENTS.length]
  };
}

export function buildApiPayload(user) {
  return {
    id: user.id,
    name: `${user.firstName} ${user.lastName}`.trim(),
    email: user.email,
    company: {
      name: user.department
    }
  };
}

export function getNextLocalId(users) {
  const highestId = users.reduce((maxId, user) => Math.max(maxId, Number(user.id) || 0), 0);
  return highestId + 1;
}

export function formatCountLabel(count) {
  return `${count} ${count === 1 ? 'user' : 'users'}`;
}
