import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCompare } from '../CompareContext';

export default function Navbar() {
  const location = useLocation();
  const { compareList } = useCompare();
  const active = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-brand">🎓 CollegeScope</Link>
        <div className="nav-links">
          <Link to="/" className={active('/')}>Colleges</Link>
          <Link to="/compare" className={active('/compare')}>
            Compare {compareList.length > 0 && <span style={{background:'var(--accent)',color:'#fff',borderRadius:'10px',padding:'1px 7px',fontSize:'11px',fontWeight:700}}>{compareList.length}</span>}
          </Link>
          <Link to="/predict" className={active('/predict')}>Rank Predictor</Link>
        </div>
      </div>
    </nav>
  );
}
