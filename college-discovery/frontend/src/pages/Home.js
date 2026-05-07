import React, { useState, useEffect, useCallback } from 'react';
import CollegeCard from '../components/CollegeCard';
import CompareBar from '../components/CompareBar';
import { api } from '../api';

const SORT_OPTIONS = [
  { value: '', label: 'Default Sort' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'placement', label: 'Best Placements' },
  { value: 'fees_asc', label: 'Fees: Low → High' },
  { value: 'fees_desc', label: 'Fees: High → Low' },
];

const LOCATION_OPTIONS = [
  '', 'Maharashtra', 'Delhi', 'Tamil Nadu', 'Karnataka', 'Rajasthan',
  'Uttar Pradesh', 'West Bengal', 'Telangana', 'Gujarat'
];

const COURSE_OPTIONS = [
  '', 'Computer Science', 'Mechanical', 'Electrical', 'Civil', 'Electronics',
  'Chemical', 'MBA', 'Biotech', 'Information Technology'
];

export default function Home() {
  const [colleges, setColleges] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [location, setLocation] = useState('');
  const [maxFees, setMaxFees] = useState('');
  const [course, setCourse] = useState('');
  const [sort, setSort] = useState('');

  const fetchColleges = useCallback(async () => {
    setLoading(true);
    const params = { page, limit: 9 };
    if (search) params.search = search;
    if (location) params.location = location;
    if (maxFees) params.maxFees = maxFees;
    if (course) params.course = course;
    if (sort) params.sort = sort;
    try {
      const data = await api.getColleges(params);
      setColleges(data.data || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch {
      setColleges([]);
    }
    setLoading(false);
  }, [page, search, location, maxFees, course, sort]);

  useEffect(() => { fetchColleges(); }, [fetchColleges]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const handleFilter = (setter) => (e) => { setter(e.target.value); setPage(1); };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <>
      {/* ── Hero ── */}
      <div className="hero">
        <h1 className="hero-title">Find Your Dream College</h1>
        <p className="hero-sub">Discover, compare and predict admissions across India's top institutions</p>
        <form className="hero-search" onSubmit={handleSearch}>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Search by college name or location..."
            />
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
          </div>
        </form>
        <div className="hero-stats">
          <div><div className="hero-stat-val">500+</div><div className="hero-stat-label">Colleges</div></div>
          <div><div className="hero-stat-val">50+</div><div className="hero-stat-label">Cities</div></div>
          <div><div className="hero-stat-val">95%</div><div className="hero-stat-label">Avg Placement</div></div>
          <div><div className="hero-stat-val">12L+</div><div className="hero-stat-label">Avg Package</div></div>
        </div>
      </div>

      <div className="container page">
        {/* ── Filters ── */}
        <div className="filters-row">
          <select className="filter-select" value={location} onChange={handleFilter(setLocation)}>
            <option value="">All Locations</option>
            {LOCATION_OPTIONS.filter(Boolean).map(l => <option key={l} value={l}>{l}</option>)}
          </select>

          <select className="filter-select" value={maxFees} onChange={handleFilter(setMaxFees)}>
            <option value="">Any Fees</option>
            <option value="100000">Under ₹1L/yr</option>
            <option value="200000">Under ₹2L/yr</option>
            <option value="400000">Under ₹4L/yr</option>
            <option value="600000">Under ₹6L/yr</option>
          </select>

          <select className="filter-select" value={course} onChange={handleFilter(setCourse)}>
            <option value="">All Courses</option>
            {COURSE_OPTIONS.filter(Boolean).map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <select className="filter-select" value={sort} onChange={handleFilter(setSort)}>
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          {(search || location || maxFees || course || sort) && (
            <button className="btn btn-ghost btn-sm" onClick={() => {
              setSearch(''); setSearchInput(''); setLocation('');
              setMaxFees(''); setCourse(''); setSort(''); setPage(1);
            }}>✕ Clear</button>
          )}
        </div>

        {/* ── Results header ── */}
        <div style={{ margin: '24px 0 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            {search ? `Results for "${search}"` : 'All Colleges'}
          </h2>
          <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{total} colleges found</span>
        </div>

        {/* ── Grid ── */}
        {loading ? (
          <div className="spinner" />
        ) : colleges.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏫</div>
            <h3>No colleges found</h3>
            <p>Try adjusting your filters or search term</p>
          </div>
        ) : (
          <div className="grid-3">
            {colleges.map(c => <CollegeCard key={c.id} college={c} />)}
          </div>
        )}

        {/* ── Pagination ── */}
        {totalPages > 1 && (
          <div className="pagination">
            <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
            {pages.map(p => (
              <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>›</button>
          </div>
        )}
      </div>

      <CompareBar />
    </>
  );
}
