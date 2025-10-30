import React, { useEffect, useState } from 'react';

const empty = { title: '', amount: '', category: '', date: '' };

export default function ExpenseForm({ onAdd, editing, onEdit, onCancel }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (editing) {
      setForm({ title: editing.title, amount: editing.amount, category: editing.category, date: editing.date.slice(0,10) });
    } else {
      setForm(empty);
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || form.amount === '' || !form.category || !form.date) return alert('All fields required');
    const payload = { ...form, amount: Number(form.amount) };
    if (editing) onEdit(editing._id, payload); else onAdd(payload);
    setForm(empty);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{editing ? 'Edit Expense' : 'Add Expense'}</h2>
      <label>Title
        <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      </label>
      <label>Amount
        <input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
      </label>
      <label>Category
        <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
      </label>
      <label>Date
        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
      </label>
      <div className="buttons">
        <button type="submit">{editing ? 'Save' : 'Add'}</button>
        {editing && <button type="button" onClick={() => { onCancel(); setForm(empty); }}>Cancel</button>}
      </div>
    </form>
  );
}
