import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCompare } from '../CompareContext';

export default function CompareBar() {
  const { compareList, removeFromCompare } = useCompare();
  const navigate = useNavigate();

  if (compareList.length === 0) return null;

  return (
    <div className="compare-bar">
      <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
        Compare ({compareList.length}/3):
      </span>
      <div className="compare-chips">
        {compareList.map(c => (
          <div key={c.id} className="compare-chip">
            {c.short_name}
            <span className="compare-chip-remove" onClick={() => removeFromCompare(c.id)}>×</span>
          </div>
        ))}
      </div>
      <button
        className="btn btn-primary btn-sm"
        onClick={() => navigate('/compare')}
        disabled={compareList.length < 2}
      >
        Compare Now →
      </button>
    </div>
  );
}
