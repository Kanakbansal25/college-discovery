import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useCompare } from '../CompareContext';

const fmt = (n) => n ? `₹${(n / 100000).toFixed(1)}L` : '—';
const fmtFees = (n) => n ? (n >= 100000 ? `₹${(n / 100000).toFixed(1)}L/yr` : `₹${(n / 1000).toFixed(0)}K/yr`) : '—';

function Best({ values, fn, better = 'max' }) {
  const nums = values.map(fn).filter(Boolean);
  const best = better === 'max' ? Math.max(...nums) : Math.min(...nums);
  return { best, isBest: (v) => fn(v) === best };
}

export default function Compare() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (compareList.length === 0) { setColleges([]); return; }
    setLoading(true);
    api.compare(compareList.map(c => c.id)).then(data => {
      setColleges(data);
      setLoading(false);
    });
  }, [compareList]);

  if (compareList.length === 0) {
    return (
      <div className="container page">
        <h1 className="section-heading">Compare Colleges</h1>
        <div className="empty-state">
          <div className="empty-icon">⚖️</div>
          <h3>No colleges selected</h3>
          <p style={{ marginBottom: 24 }}>Go to the college listing and click "+ Compare" on 2–3 colleges</p>
          <Link to="/" className="btn btn-primary">Browse Colleges →</Link>
        </div>
      </div>
    );
  }

  const ratingBest = Best({ values: colleges, fn: c => c.rating, better: 'max' });
  const feesBest = Best({ values: colleges, fn: c => c.fees, better: 'min' });
  const placementBest = Best({ values: colleges, fn: c => c.placement_percentage, better: 'max' });
  const pkgBest = Best({ values: colleges, fn: c => c.avg_package, better: 'max' });

  const rows = [
    { label: 'Location', render: c => c.location },
    { label: 'Type', render: c => <span className={`tag ${c.type === 'Government' ? 'tag-green' : 'tag-amber'}`}>{c.type}</span> },
    { label: 'Annual Fees', render: c => fmtFees(c.fees), isBest: c => feesBest.isBest(c), betterLabel: '✓ Lowest' },
    { label: 'Rating', render: c => `⭐ ${c.rating} / 5`, isBest: c => ratingBest.isBest(c), betterLabel: '✓ Highest' },
    { label: 'Placement %', render: c => `${c.placement_percentage}%`, isBest: c => placementBest.isBest(c), betterLabel: '✓ Best' },
    { label: 'Avg Package', render: c => fmt(c.avg_package), isBest: c => pkgBest.isBest(c), betterLabel: '✓ Highest' },
    { label: 'Highest Package', render: c => fmt(c.highest_package) },
    { label: 'Accreditation', render: c => c.accreditation },
    { label: 'Entrance Exam', render: c => c.exam },
    { label: 'Established', render: c => c.established },
    { label: 'Total Students', render: c => c.total_students?.toLocaleString() },
    {
      label: 'Courses', render: c => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {c.courses?.slice(0, 3).map((cr, i) => (
            <span key={i} style={{ fontSize: 12, color: 'var(--text-muted)' }}>• {cr.name}</span>
          ))}
          {c.courses?.length > 3 && <span style={{ fontSize: 12, color: 'var(--accent-2)' }}>+{c.courses.length - 3} more</span>}
        </div>
      )
    },
    {
      label: 'Top Recruiters', render: c => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {c.placements?.top_recruiters?.slice(0, 3).map(r => (
            <span key={r} style={{ fontSize: 11, background: 'var(--navy-4)', padding: '2px 8px', borderRadius: 6 }}>{r}</span>
          ))}
        </div>
      )
    },
  ];

  return (
    <div className="container page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="section-heading">Compare Colleges</h1>
          <p className="section-sub" style={{ margin: 0 }}>Side-by-side comparison to make the best decision</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/" className="btn btn-outline btn-sm">+ Add More</Link>
          <button className="btn btn-danger btn-sm" onClick={clearCompare}>Clear All</button>
        </div>
      </div>

      {loading ? <div className="spinner" /> : (
        <div className="fade-in">
          {/* Winning summary */}
          {colleges.length >= 2 && (
            <div className="card" style={{ padding: 20, marginBottom: 24, background: 'rgba(79,142,247,0.06)', borderColor: 'rgba(79,142,247,0.2)' }}>
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                {[
                  { label: '🏆 Best Rated', val: colleges.reduce((a, b) => a.rating > b.rating ? a : b)?.short_name },
                  { label: '💸 Most Affordable', val: colleges.reduce((a, b) => a.fees < b.fees ? a : b)?.short_name },
                  { label: '🎯 Best Placements', val: colleges.reduce((a, b) => a.placement_percentage > b.placement_percentage ? a : b)?.short_name },
                  { label: '💰 Highest Package', val: colleges.reduce((a, b) => a.avg_package > b.avg_package ? a : b)?.short_name },
                ].map(({ label, val }) => (
                  <div key={label}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 4 }}>{label}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent-2)' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="compare-table-wrap card">
            <table className="compare-table">
              <thead>
                <tr>
                  <th style={{ minWidth: 160 }}>Criteria</th>
                  {colleges.map(c => (
                    <th key={c.id} style={{ minWidth: 200 }}>
                      <div className="compare-college-name">{c.short_name}</div>
                      <div className="compare-college-loc">{c.location}</div>
                      <button
                        className="btn btn-danger btn-sm"
                        style={{ marginTop: 10 }}
                        onClick={() => removeFromCompare(c.id)}
                      >Remove</button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <td>{row.label}</td>
                    {colleges.map(c => {
                      const best = row.isBest?.(c);
                      return (
                        <td key={c.id} style={best ? { background: 'rgba(34,197,94,0.05)' } : {}}>
                          <div style={best ? { color: 'var(--green)', fontWeight: 700 } : {}}>
                            {row.render(c)}
                            {best && <div style={{ fontSize: 11, color: 'var(--green)', marginTop: 4 }}>{row.betterLabel}</div>}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
