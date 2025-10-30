const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const register = (data) => fetch(`${BASE}/api/auth/register`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
}).then(r => r.json());

export const login = (data) => fetch(`${BASE}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
}).then(r => r.json());

export const fetchExpenses = () => fetch(`${BASE}/api/expenses`, { headers: { ...getAuthHeader() } }).then(r => r.json());
export const createExpense = (data) => fetch(`${BASE}/api/expenses`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
  body: JSON.stringify(data)
}).then(r => r.json());
export const updateExpense = (id, data) => fetch(`${BASE}/api/expenses/${id}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
  body: JSON.stringify(data)
}).then(r => r.json());
export const deleteExpense = (id) => fetch(`${BASE}/api/expenses/${id}`, { method: 'DELETE', headers: { ...getAuthHeader() } }).then(r => r.json());
