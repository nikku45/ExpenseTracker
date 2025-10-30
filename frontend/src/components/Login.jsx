import React, { useState } from 'react';
import { login } from '../api';

export default function Login({ onAuth }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    const res = await login(form);
    if (res.token) {
      localStorage.setItem('token', res.token);
      onAuth(res);
    } else {
      setErr(res.error || 'Login failed');
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3>Login</h3>
      <label>Email
        <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      </label>
      <label>Password
        <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      </label>
      <div className="buttons">
        <button type="submit">Login</button>
      </div>
      {err && <div className="muted">{err}</div>}
    </form>
  );
}
