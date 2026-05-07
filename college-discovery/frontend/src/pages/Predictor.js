import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

const EXAMS = [
  { value: 'JEE Advanced', label: 'JEE Advanced', desc: 'For IITs — Air Rank (AIR)', max: 50000 },
  { value: 'JEE Main', label: 'JEE Main', desc: 'For NITs, IIITs & GFTIs — CRL Rank', max: 1500000 },
  { value: 'BITSAT', label: 'BITSAT', desc: 'BITS Pilani — Score (out of 450)', max: 450 },
  { value: 'VITEEE', label: 'VITEEE', desc: 'VIT University — Rank', max: 200000 },
  { value: 'WBJEE', label: 'WBJEE', desc: 'West Bengal — State Rank', max: 100000 },
  { value: 'TNEA', label: 'TNEA', desc: 'Tamil Nadu Engineering Admissions — Rank', max: 200000 },
  { value: 'MET', label: 'MET (Manipal)', desc: 'Manipal Entrance Test — Rank', max: 100000 },
  { value: 'SRMJEEE', label: 'SRMJEEE', desc: 'SRM Joint Entrance Exam — Rank', max: 500000 },
];

const fmtFees = (n) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L/yr` : `₹${(n / 1000).toFixed(0)}K/yr`;
const fmtPkg = (n) => `₹${(n / 100000).toFixed(1)}L`;

export default function Predictor() {
  const [exam, setExam] = useState('');
  const [rank, setRank] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const selectedExam = EXAMS.find(e => e.value === exam);

  const handlePredict = async (e) => {
    e.preventDefault();
    if (!exam) { setError('Please select an exam'); return; }
    if (!rank || isNaN(rank) || Number(rank) < 1) { setError('Please enter a valid rank'); return; }
    setError('');
    setLoading(true);
    try {
      const data = await api.predict(exam, rank);
      setResults(data);
    } catch {
      setError('Failed to fetch predictions. Please try again.');
    }
    setLoading(false);
  };

  const chanceCount = results ? {
    High: results.colleges.filter(c => c.chance === 'High').length,
    Medium: results.colleges.filter(c => c.chance === 'Medium').length,
    Low: results.colleges.filter(c => c.chance === 'Low').length,
  } : null;

  return (
    <div className="container page">
      <div className="predictor-wrap">
        <div className="predictor-card fade-in">
          <h2>🎯 College Rank Predictor</h2>
          <p>Enter your exam and rank to discover which colleges you're likely to get into</p>

          <form onSubmit={handlePredict}>
            <div className="form-group">
              <label className="form-label">Select Exam</label>
              <select
                className="form-input"
                value={exam}
                onChange={e => { setExam(e.target.value); setResults(null); }}
              >
                <option value="">Choose your exam...</option>
                {EXAMS.map(ex => (
                  <option key={ex.value} value={ex.value}>{ex.label} — {ex.desc}</option>
                ))}
              </select>
            </div>

            {selectedExam && (
              <div style={{ background: 'var(--navy-2)', borderRadius: 10, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: 'var(--text-muted)' }}>
                💡 <strong style={{ color: 'var(--accent-2)' }}>{selectedExam.label}</strong>: {selectedExam.desc}.
                Typical range: 1 – {selectedExam.max.toLocaleString()}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Your Rank / Score</label>
              <input
                className="form-input"
                type="number"
                min="1"
                value={rank}
                onChange={e => { setRank(e.target.value); setResults(null); }}
                placeholder={selectedExam ? `Enter rank (1 – ${selectedExam.max.toLocaleString()})` : 'Enter your rank...'}
              />
            </div>

            {error && (
              <div style={{ color: 'var(--red)', fontSize: 13, marginBottom: 16, padding: '10px 14px', background: 'rgba(239,68,68,0.1)', borderRadius: 8 }}>
                ⚠️ {error}
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }} disabled={loading}>
              {loading ? '⏳ Predicting...' : '🔮 Predict My Colleges'}
            </button>
          </form>
        </div>

        {/* ── Results ── */}
        {results && (
          <div className="fade-in" style={{ marginTop: 32 }}>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
                Results for {results.exam} — Rank {Number(results.rank).toLocaleString()}
              </h3>
              {chanceCount && (
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {[
                    { label: 'High Chance', count: chanceCount.High, cls: 'tag-green' },
                    { label: 'Medium Chance', count: chanceCount.Medium, cls: 'tag-amber' },
                    { label: 'Low Chance', count: chanceCount.Low, cls: 'tag-blue' },
                  ].map(({ label, count, cls }) => count > 0 && (
                    <span key={label} className={`tag ${cls}`}>{count} {label}</span>
                  ))}
                </div>
              )}
            </div>

            {results.colleges.length === 0 ? (
              <div className="empty-state" style={{ padding: '40px 20px' }}>
                <div className="empty-icon">😔</div>
                <h3>No colleges found</h3>
                <p>Your rank may be outside the typical cutoff range for this exam. Try a different exam or check your rank.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['High', 'Medium', 'Low'].map(chance => {
                  const group = results.colleges.filter(c => c.chance === chance);
                  if (!group.length) return null;
                  return (
                    <div key={chance}>
                      <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: 10, marginTop: 8 }}>
                        {chance === 'High' ? '✅' : chance === 'Medium' ? '🟡' : '🔴'} {chance} Chance
                      </div>
                      {group.map(c => (
                        <Link key={c.id} to={`/college/${c.id}`} className="result-card" style={{ marginBottom: 10, display: 'flex' }}>
                          <img src={c.image} alt={c.short_name}
                            style={{ width: 56, height: 56, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=60'; }} />
                          <div className="result-card-info">
                            <div className="result-card-name">{c.name}</div>
                            <div className="result-card-loc">{c.location} · {fmtFees(c.fees)} · {c.placement_percentage}% placed · Avg {fmtPkg(c.avg_package)}</div>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                            <span className={`chance-badge chance-${c.chance}`}>{c.chance} Chance</span>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>⭐ {c.rating}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
