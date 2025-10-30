import React from 'react';

export default function Filters({ filters, setFilters, categories }) {
  return (
    <div className="card">
      <h4>Filters</h4>
      <label>Category
        <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
          <option value="">All</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label>From
        <input type="date" value={filters.from} onChange={e => setFilters({ ...filters, from: e.target.value })} />
      </label>
      <label>To
        <input type="date" value={filters.to} onChange={e => setFilters({ ...filters, to: e.target.value })} />
      </label>
      <div className="buttons">
        <button type="button" onClick={() => setFilters({ category: '', from: '', to: '' })}>Clear</button>
      </div>
    </div>
  );
}
