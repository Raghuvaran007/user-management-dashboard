import axios from 'axios';
import { API_URL } from '../utils/constants';

export async function getUsers() {
  return axios.get(API_URL);
}

export async function createUser(user) {
  return axios.post(API_URL, user);
}

export async function updateUser(id, user) {
  return axios.put(`${API_URL}/${id}`, user);
}

export async function deleteUser(id) {
  return axios.delete(`${API_URL}/${id}`);
}
