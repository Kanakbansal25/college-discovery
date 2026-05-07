import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useCompare } from '../CompareContext';

const fmt = (n) => `₹${(n / 100000).toFixed(1)}L`;
const fmtFees = (n) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L/yr` : `₹${(n / 1000).toFixed(0)}K/yr`;

function Stars({ rating }) {
  return (
    <span style={{ color: '#f59e0b' }}>
      {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
    </span>
  );
}

export default function CollegeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  useEffect(() => {
    api.getCollege(id).then(data => { setCollege(data); setLoading(false); });
  }, [id]);

  if (loading) return <div className="spinner" />;
  if (!college || college.error) return (
    <div className="empty-state"><div className="empty-icon">❌</div><h3>College not found</h3></div>
  );

  const inCompare = isInCompare(college.id);

  return (
    <div className="fade-in">
      {/* ── Hero Image ── */}
      <div className="detail-hero">
        <img src={college.image} alt={college.name}
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80'; }} />
        <div className="detail-hero-overlay">
          <div style={{ maxWidth: 1280, width: '100%', margin: '0 auto' }}>
            <button className="btn btn-ghost btn-sm" style={{ marginBottom: 16 }} onClick={() => navigate(-1)}>← Back</button>
            <div className="detail-title">{college.name}</div>
            <div className="detail-subtitle">
              <span>📍 {college.location}</span>
              <span>🏛 Est. {college.established}</span>
              <span>🎓 {college.accreditation}</span>
              <span>⭐ {college.rating}/5</span>
              <span className={`tag ${college.type === 'Government' ? 'tag-green' : 'tag-amber'}`}>{college.type}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
        {/* ── Action buttons ── */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
          <button
            className={`btn ${inCompare ? 'btn-danger' : 'btn-outline'}`}
            onClick={() => inCompare ? removeFromCompare(college.id) : addToCompare(college)}
          >
            {inCompare ? '✓ In Compare' : '+ Add to Compare'}
          </button>
          <a href={college.website} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            🌐 Visit Website
          </a>
        </div>

        {/* ── Tabs ── */}
        <div className="detail-tabs">
          {['overview', 'courses', 'placements', 'reviews'].map(t => (
            <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* ── Overview ── */}
        {tab === 'overview' && (
          <div className="fade-in">
            <div className="info-grid">
              <div className="info-card">
                <div className="info-card-label">Annual Fees</div>
                <div className="info-card-value">{fmtFees(college.fees)}</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Rating</div>
                <div className="info-card-value">{college.rating} / 5</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Placement %</div>
                <div className="info-card-value" style={{ color: 'var(--green)' }}>{college.placement_percentage}%</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Avg Package</div>
                <div className="info-card-value">{fmt(college.avg_package)}</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Highest Package</div>
                <div className="info-card-value">{fmt(college.highest_package)}</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Total Students</div>
                <div className="info-card-value">{college.total_students?.toLocaleString()}</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Entrance Exam</div>
                <div className="info-card-value" style={{ fontSize: 16 }}>{college.exam}</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Accreditation</div>
                <div className="info-card-value" style={{ fontSize: 16 }}>{college.accreditation}</div>
              </div>
            </div>

            <div className="card" style={{ padding: 28 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 14 }}>About {college.short_name}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{college.description}</p>
              <div style={{ marginTop: 20, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {college.tags?.map(t => <span key={t} className="tag tag-blue">{t}</span>)}
              </div>
            </div>
          </div>
        )}

        {/* ── Courses ── */}
        {tab === 'courses' && (
          <div className="fade-in">
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
              Courses Offered ({college.courses?.length})
            </h3>
            <div className="card" style={{ overflow: 'hidden' }}>
              <table className="course-table">
                <thead>
                  <tr>
                    <th>Course Name</th>
                    <th>Duration</th>
                    <th>Fees/yr</th>
                    <th>Seats</th>
                  </tr>
                </thead>
                <tbody>
                  {college.courses?.map((c, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600 }}>{c.name}</td>
                      <td style={{ color: 'var(--text-muted)' }}>{c.duration}</td>
                      <td style={{ color: 'var(--accent-2)', fontWeight: 700 }}>{fmtFees(c.fees)}</td>
                      <td>
                        <span className="tag tag-blue">{c.seats} seats</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Placements ── */}
        {tab === 'placements' && (
          <div className="fade-in">
            <div className="info-grid" style={{ marginBottom: 28 }}>
              <div className="info-card">
                <div className="info-card-label">Placement Rate</div>
                <div className="info-card-value" style={{ color: 'var(--green)' }}>{college.placements?.percentage}%</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Average Package</div>
                <div className="info-card-value">{fmt(college.placements?.avg_package)}</div>
              </div>
              <div className="info-card">
                <div className="info-card-label">Highest Package</div>
                <div className="info-card-value">{fmt(college.placements?.highest_package)}</div>
              </div>
            </div>

            {/* Placement bar visual */}
            <div className="card" style={{ padding: 28, marginBottom: 20 }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 20 }}>Placement Breakdown</h4>
              {[
                { label: 'Placed Students', pct: college.placements?.percentage, color: 'var(--green)' },
                { label: 'Higher Studies', pct: 100 - college.placements?.percentage - 2, color: 'var(--accent)' },
                { label: 'Entrepreneurship', pct: 2, color: 'var(--amber)' },
              ].map(item => (
                <div key={item.label} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                    <span>{item.label}</span><span style={{ fontWeight: 700 }}>{item.pct}%</span>
                  </div>
                  <div className="bar-track" style={{ height: 8 }}>
                    <div style={{ height: 8, width: `${item.pct}%`, background: item.color, borderRadius: 4, transition: 'width 1s ease' }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: 28 }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 16 }}>Top Recruiters</h4>
              <div className="recruiter-pills">
                {college.placements?.top_recruiters?.map(r => (
                  <span key={r} className="recruiter-pill">🏢 {r}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Reviews ── */}
        {tab === 'reviews' && (
          <div className="fade-in">
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
              Student Reviews
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
              Overall Rating: <strong style={{ color: '#f59e0b' }}>⭐ {college.rating} / 5</strong>
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {college.reviews?.map((r, i) => (
                <div key={i} className="review-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span className="review-user">👤 {r.user}</span>
                    <span className="review-date">{r.date}</span>
                  </div>
                  <Stars rating={r.rating} />
                  <p className="review-comment">"{r.comment}"</p>
                </div>
              ))}
              {/* Mock add review form */}
              <div className="card" style={{ padding: 24 }}>
                <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 16 }}>Write a Review</h4>
                <div style={{ color: 'var(--text-muted)', fontSize: 14, padding: '20px', background: 'var(--navy-4)', borderRadius: 10, textAlign: 'center' }}>
                  🔐 Login to write a review
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
