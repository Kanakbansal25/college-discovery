const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = {
  getColleges: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetch(`${BASE}/colleges?${q}`).then(r => r.json());
  },
  getCollege: (id) => fetch(`${BASE}/colleges/${id}`).then(r => r.json()),
  compare: (ids) => fetch(`${BASE}/compare?ids=${ids.join(',')}`).then(r => r.json()),
  predict: (exam, rank) => fetch(`${BASE}/predict?exam=${encodeURIComponent(exam)}&rank=${rank}`).then(r => r.json()),
  getFilters: () => fetch(`${BASE}/filters`).then(r => r.json()),
};
