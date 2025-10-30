import React, { useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
Chart.register(ArcElement, Tooltip, Legend);

export default function ExpenseChart({ expenses }) {
  const byCategory = useMemo(() => {
    return expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
      return acc;
    }, {});
  }, [expenses]);

  const data = {
    labels: Object.keys(byCategory),
    datasets: [{
      data: Object.values(byCategory),
      backgroundColor: ['#2563eb', '#ef4444', '#f59e0b', '#10b981', '#7c3aed', '#06b6d4'],
    }]
  };

  if (Object.keys(byCategory).length === 0) return <div className="card muted">No chart data</div>;

  return (
    <div className="card">
      <h4>Category Breakdown</h4>
      <Pie data={data} />
    </div>
  );
}
