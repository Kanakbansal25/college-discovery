-- ============================================================
--  CollegeScope Database Schema
--  Run this file first before seeding
-- ============================================================

-- Drop tables if they exist (for clean re-runs)
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS courses CASCADE;
DROP TABLE IF EXISTS placements CASCADE;
DROP TABLE IF EXISTS colleges CASCADE;

-- ── Colleges ──────────────────────────────────────────────
CREATE TABLE colleges (
  id                   SERIAL PRIMARY KEY,
  name                 VARCHAR(255) NOT NULL,
  short_name           VARCHAR(100) NOT NULL,
  location             VARCHAR(255) NOT NULL,
  city                 VARCHAR(100) NOT NULL,
  state                VARCHAR(100) NOT NULL,
  fees                 INTEGER NOT NULL,
  rating               NUMERIC(2,1) NOT NULL,
  type                 VARCHAR(50) NOT NULL CHECK (type IN ('Government', 'Private')),
  established          INTEGER,
  image                TEXT,
  description          TEXT,
  website              VARCHAR(255),
  accreditation        VARCHAR(50),
  total_students       INTEGER,
  exam                 VARCHAR(100),
  min_rank             INTEGER,
  max_rank             INTEGER,
  tags                 TEXT[],
  created_at           TIMESTAMP DEFAULT NOW()
);

-- ── Courses ───────────────────────────────────────────────
CREATE TABLE courses (
  id           SERIAL PRIMARY KEY,
  college_id   INTEGER NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  name         VARCHAR(255) NOT NULL,
  duration     VARCHAR(50),
  fees         INTEGER,
  seats        INTEGER
);

-- ── Placements ────────────────────────────────────────────
CREATE TABLE placements (
  id                  SERIAL PRIMARY KEY,
  college_id          INTEGER NOT NULL REFERENCES colleges(id) ON DELETE CASCADE UNIQUE,
  percentage          INTEGER NOT NULL,
  avg_package         BIGINT,
  highest_package     BIGINT,
  top_recruiters      TEXT[]
);

-- ── Reviews ───────────────────────────────────────────────
CREATE TABLE reviews (
  id           SERIAL PRIMARY KEY,
  college_id   INTEGER NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  user_name    VARCHAR(100) NOT NULL,
  rating       INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment      TEXT,
  created_at   DATE DEFAULT CURRENT_DATE
);

-- ── Indexes for performance ───────────────────────────────
CREATE INDEX idx_colleges_state    ON colleges(state);
CREATE INDEX idx_colleges_fees     ON colleges(fees);
CREATE INDEX idx_colleges_rating   ON colleges(rating);
CREATE INDEX idx_colleges_exam     ON colleges(exam);
CREATE INDEX idx_courses_college   ON courses(college_id);
CREATE INDEX idx_reviews_college   ON reviews(college_id);

-- Done!
SELECT 'Schema created successfully!' AS status;
