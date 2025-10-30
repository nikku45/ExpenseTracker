import React, { useEffect, useState, useMemo } from 'react';
import { fetchExpenses, createExpense, updateExpense, deleteExpense, login, register } from './api';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import Login from './components/Login';
import Register from './components/Register';
import Filters from './components/Filters';
import ExpenseChart from './components/ExpenseChart';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem('token');
    const email = localStorage.getItem('email');
    return token ? { token, email } : null;
  });
  const [showRegister, setShowRegister] = useState(false);
  const [filters, setFilters] = useState({ category: '', from: '', to: '' });

  const load = () => fetchExpenses().then(data => {
    if (!data) setExpenses([]);
    else setExpenses(data);
  }).catch(err => {
    console.error(err);
    setExpenses([]);
  });

  useEffect(() => {
    if (auth) load();
    else setExpenses([]);
  }, [auth]);

  const handleAuth = (res) => {
    if (res && res.token) {
      localStorage.setItem('token', res.token);
      if (res.user && res.user.email) localStorage.setItem('email', res.user.email);
      setAuth({ token: res.token, email: res.user?.email });
      load();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    setAuth(null);
    setExpenses([]);
  };

  const handleAdd = async (data) => {
    await createExpense(data);
    load();
  };

  const handleEdit = async (id, data) => {
    await updateExpense(id, data);
    setEditing(null);
    load();
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    load();
  };

  // derive categories for filters
  const categories = useMemo(() => {
    const s = new Set(expenses.map(e => e.category));
    return Array.from(s);
  }, [expenses]);

  // apply filters
  const filtered = useMemo(() => {
    return expenses.filter(e => {
      if (filters.category && e.category !== filters.category) return false;
      if (filters.from && new Date(e.date) < new Date(filters.from)) return false;
      if (filters.to && new Date(e.date) > new Date(filters.to)) return false;
      return true;
    });
  }, [expenses, filters]);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      {!auth ? (
        <div className="layout">
          <div className="left">
            {showRegister ? <Register onAuth={handleAuth} /> : <Login onAuth={handleAuth} />}
            <div className="card">
              <button onClick={() => setShowRegister(s => !s)} style={{ width: '100%' }}>
                {showRegister ? 'Have an account? Login' : 'No account? Register'}
              </button>
            </div>
          </div>
          <div className="right">
            <div className="card">
              <h3>Welcome</h3>
              <div className="muted">Please login or register to manage your expenses.</div>
            </div>
            <Summary expenses={[]} />
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
            <div className="muted">Signed in as: {auth.email || 'user'}</div>
            <div>
              <button onClick={handleLogout} style={{ background: '#ef4444' }}>Logout</button>
            </div>
          </div>

          <div className="layout">
            <div className="left">
              <ExpenseForm onAdd={handleAdd} onEdit={handleEdit} editing={editing} onCancel={() => setEditing(null)} />
              <Filters filters={filters} setFilters={setFilters} categories={categories} />
            </div>

            <div className="right">
              <Summary expenses={filtered} />
              <ExpenseChart expenses={filtered} />
              <ExpenseList expenses={filtered} onDelete={handleDelete} onStartEdit={(e) => setEditing(e)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
