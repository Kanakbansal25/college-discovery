require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db/pool');

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({ origin: '*' }));
app.use(express.json());

function paginate(total, page, limit) {
  return { total, page: Number(page), totalPages: Math.ceil(total / limit) };
}

app.get('/api/colleges', async (req, res) => {
  const { search, location, minFees, maxFees, course, sort, page = 1, limit = 9 } = req.query;
  const offset = (page - 1) * limit;
  try {
    const conditions = []; const values = []; let idx = 1;
    if (search) { conditions.push(`(c.name ILIKE $${idx} OR c.short_name ILIKE $${idx} OR c.location ILIKE $${idx})`); values.push(`%${search}%`); idx++; }
    if (location) { conditions.push(`(c.state ILIKE $${idx} OR c.city ILIKE $${idx})`); values.push(`%${location}%`); idx++; }
    if (minFees) { conditions.push(`c.fees >= $${idx}`); values.push(Number(minFees)); idx++; }
    if (maxFees) { conditions.push(`c.fees <= $${idx}`); values.push(Number(maxFees)); idx++; }
    if (course) { conditions.push(`EXISTS (SELECT 1 FROM courses cr WHERE cr.college_id = c.id AND cr.name ILIKE $${idx})`); values.push(`%${course}%`); idx++; }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const orderMap = { rating: 'c.rating DESC', fees_asc: 'c.fees ASC', fees_desc: 'c.fees DESC', placement: 'p.percentage DESC' };
    const order = orderMap[sort] || 'c.id ASC';
    const countResult = await pool.query(`SELECT COUNT(*) FROM colleges c LEFT JOIN placements p ON p.college_id = c.id ${where}`, values);
    const total = parseInt(countResult.rows[0].count);
    const result = await pool.query(
      `SELECT c.*, p.percentage AS placement_percentage, p.avg_package, p.highest_package FROM colleges c LEFT JOIN placements p ON p.college_id = c.id ${where} ORDER BY ${order} LIMIT $${idx} OFFSET $${idx+1}`,
      [...values, Number(limit), Number(offset)]
    );
    res.json({ data: result.rows, ...paginate(total, page, limit) });
  } catch (err) { res.status(500).json({ error: 'Database error', detail: err.message }); }
});

app.get('/api/colleges/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [cr, coursesR, placR, revR] = await Promise.all([
      pool.query('SELECT * FROM colleges WHERE id = $1', [id]),
      pool.query('SELECT * FROM courses WHERE college_id = $1 ORDER BY id', [id]),
      pool.query('SELECT * FROM placements WHERE college_id = $1', [id]),
      pool.query('SELECT * FROM reviews WHERE college_id = $1 ORDER BY created_at DESC', [id]),
    ]);
    if (!cr.rows.length) return res.status(404).json({ error: 'College not found' });
    const college = cr.rows[0]; const p = placR.rows[0] || {};
    res.json({
      ...college,
      placement_percentage: p.percentage, avg_package: p.avg_package, highest_package: p.highest_package,
      courses: coursesR.rows,
      placements: { percentage: p.percentage, avg_package: p.avg_package, highest_package: p.highest_package, top_recruiters: p.top_recruiters || [] },
      reviews: revR.rows.map(r => ({ user: r.user_name, rating: r.rating, comment: r.comment, date: r.created_at?.toISOString?.()?.split('T')[0] || r.created_at })),
    });
  } catch (err) { res.status(500).json({ error: 'Database error', detail: err.message }); }
});

app.get('/api/compare', async (req, res) => {
  const { ids } = req.query;
  if (!ids) return res.status(400).json({ error: 'ids required' });
  try {
    const idArr = ids.split(',').map(Number);
    const result = await pool.query(
      `SELECT c.*, p.percentage AS placement_percentage, p.avg_package, p.highest_package, p.top_recruiters,
       COALESCE(json_agg(DISTINCT jsonb_build_object('name',cr.name,'duration',cr.duration,'fees',cr.fees,'seats',cr.seats)) FILTER (WHERE cr.id IS NOT NULL),'[]') AS courses
       FROM colleges c LEFT JOIN placements p ON p.college_id=c.id LEFT JOIN courses cr ON cr.college_id=c.id
       WHERE c.id=ANY($1) GROUP BY c.id,p.percentage,p.avg_package,p.highest_package,p.top_recruiters`, [idArr]
    );
    res.json(result.rows.map(c => ({ ...c, placements: { percentage: c.placement_percentage, avg_package: c.avg_package, highest_package: c.highest_package, top_recruiters: c.top_recruiters||[] } })));
  } catch (err) { res.status(500).json({ error: 'Database error', detail: err.message }); }
});

app.get('/api/predict', async (req, res) => {
  const { exam, rank } = req.query;
  if (!exam || !rank) return res.status(400).json({ error: 'exam and rank required' });
  try {
    const r = Number(rank);
    const examCond = exam === 'JEE Main' ? `c.exam IN ('JEE Main','JEE Advanced')` : `c.exam = $3`;
    const params = exam === 'JEE Main' ? [r, r] : [r, r, exam];
    const result = await pool.query(
      `SELECT c.*, p.percentage AS placement_percentage, p.avg_package FROM colleges c LEFT JOIN placements p ON p.college_id=c.id WHERE c.min_rank<=$1 AND c.max_rank>=$2 AND ${examCond} ORDER BY c.min_rank ASC`, params
    );
    const colleges = result.rows.map(c => {
      const range = c.max_rank - c.min_rank;
      const chance = r <= c.min_rank + range*0.3 ? 'High' : r <= c.min_rank + range*0.7 ? 'Medium' : 'Low';
      return { ...c, chance };
    });
    res.json({ exam, rank: r, colleges });
  } catch (err) { res.status(500).json({ error: 'Database error', detail: err.message }); }
});

app.get('/api/filters', async (req, res) => {
  try {
    const [s, e, c] = await Promise.all([
      pool.query('SELECT DISTINCT state FROM colleges ORDER BY state'),
      pool.query('SELECT DISTINCT exam FROM colleges ORDER BY exam'),
      pool.query('SELECT DISTINCT name FROM courses ORDER BY name'),
    ]);
    res.json({ states: s.rows.map(r=>r.state), exams: e.rows.map(r=>r.exam), courses: c.rows.map(r=>r.name) });
  } catch (err) { res.status(500).json({ error: 'Database error', detail: err.message }); }
});

app.post('/api/reviews', async (req, res) => {
  const { college_id, user_name, rating, comment } = req.body;
  if (!college_id || !user_name || !rating) return res.status(400).json({ error: 'Missing fields' });
  try {
    const result = await pool.query(`INSERT INTO reviews (college_id,user_name,rating,comment) VALUES ($1,$2,$3,$4) RETURNING *`, [college_id,user_name,rating,comment]);
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: 'Database error', detail: err.message }); }
});

app.get('/', (req, res) => res.json({ status: 'CollegeScope API running', db: 'PostgreSQL' }));
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
