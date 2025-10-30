import React from 'react';

export default function ExpenseList({ expenses, onDelete, onStartEdit }) {
  if (!expenses || expenses.length === 0) return <div className="card">No expenses yet</div>;

  return (
    <div className="card">
      <h3>Expenses</h3>
      <ul className="list">
        {expenses.map(e => (
          <li key={e._id} className="item">
            <div>
              <strong>{e.title}</strong>
              <div className="muted">{new Date(e.date).toLocaleDateString()} — {e.category}</div>
            </div>
            <div className="controls">
              <div className="amount">₹{e.amount}</div>
              <button onClick={() => onStartEdit(e)}>Edit</button>
              <button onClick={() => { if (confirm('Delete?')) onDelete(e._id); }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
