import React, { useMemo } from 'react';

export default function Summary({ expenses }) {
  const total = useMemo(() => expenses.reduce((s, e) => s + Number(e.amount), 0), [expenses]);
  const byCategory = useMemo(() => {
    return expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
      return acc;
    }, {});
  }, [expenses]);

  return (
    <div className="card">
      <h3>Summary</h3>
      <div className="summary-row"><strong>Total:</strong> ₹{total}</div>
      <div>
        {Object.keys(byCategory).length === 0 ? <div className="muted">No data</div> : (
          <ul>
            {Object.entries(byCategory).map(([cat, amt]) => (
              <li key={cat}>{cat}: ₹{amt}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
