import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCompare } from '../CompareContext';

const fmt = (n) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L/yr` : `₹${(n / 1000).toFixed(0)}K/yr`;

export default function CollegeCard({ college }) {
  const navigate = useNavigate();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const inCompare = isInCompare(college.id);

  const handleCompare = (e) => {
    e.stopPropagation();
    inCompare ? removeFromCompare(college.id) : addToCompare(college);
  };

  return (
    <div className="card college-card fade-in" onClick={() => navigate(`/college/${college.id}`)}>
      <img
        className="college-card-img"
        src={college.image}
        alt={college.name}
        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80'; }}
      />
      <div className="college-card-body">
        <span className={`college-card-type ${college.type === 'Government' ? 'type-govt' : 'type-private'}`}>
          {college.type}
        </span>
        <div className="college-card-name">{college.name}</div>
        <div className="college-card-location">
          <span>📍</span> {college.location}
        </div>
        <div className="college-card-meta">
          <div className="college-card-fees">{fmt(college.fees)} <span>/ year</span></div>
          <div className="rating-badge">⭐ {college.rating}</div>
        </div>
      </div>
      <div className="college-card-footer">
        <div className="placement-bar">
          <div className="placement-label">Placement Rate</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${college.placement_percentage}%` }} />
          </div>
        </div>
        <span className="placement-pct">{college.placement_percentage}%</span>
        <button
          className={`btn btn-sm ${inCompare ? 'btn-danger' : 'btn-outline'}`}
          style={{ marginLeft: 12 }}
          onClick={handleCompare}
          title={inCompare ? 'Remove from compare' : 'Add to compare'}
        >
          {inCompare ? '✓ Added' : '+ Compare'}
        </button>
      </div>
    </div>
  );
}
