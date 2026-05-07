// ============================================================
//  CollegeScope — Database Seed Script
//  Run: node db/seed.js
// ============================================================

require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

const colleges = [
  {
    name: 'Indian Institute of Technology Bombay', short_name: 'IIT Bombay',
    location: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra',
    fees: 220000, rating: 4.8, type: 'Government', established: 1958,
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    description: 'IIT Bombay is one of India\'s premier engineering institutions, known for cutting-edge research and world-class faculty. Located in the heart of Mumbai, it offers unparalleled industry connections.',
    website: 'https://www.iitb.ac.in', accreditation: 'NAAC A++', total_students: 10000,
    exam: 'JEE Advanced', min_rank: 1, max_rank: 100,
    tags: ['Engineering', 'Research', 'IIT'],
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 years', fees: 220000, seats: 120 },
      { name: 'B.Tech Electrical Engineering', duration: '4 years', fees: 220000, seats: 100 },
      { name: 'B.Tech Mechanical Engineering', duration: '4 years', fees: 220000, seats: 80 },
      { name: 'M.Tech', duration: '2 years', fees: 50000, seats: 200 },
      { name: 'PhD', duration: '4-5 years', fees: 30000, seats: 150 },
    ],
    placement: { percentage: 98, avg_package: 2100000, highest_package: 20000000, top_recruiters: ['Google', 'Microsoft', 'Amazon', 'Goldman Sachs', 'McKinsey'] },
    reviews: [
      { user_name: 'Rahul S.', rating: 5, comment: 'Best college experience. Faculty is world-class and placements are exceptional.', created_at: '2024-03-15' },
      { user_name: 'Priya M.', rating: 5, comment: 'Infrastructure is amazing, research opportunities are endless.', created_at: '2024-02-20' },
      { user_name: 'Aditya K.', rating: 4, comment: 'Tough curriculum but totally worth it. Got placed at Google.', created_at: '2024-01-10' },
    ],
  },
  {
    name: 'Indian Institute of Technology Delhi', short_name: 'IIT Delhi',
    location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi',
    fees: 215000, rating: 4.8, type: 'Government', established: 1961,
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    description: 'IIT Delhi is a public technical university recognized as an Institute of National Importance, consistently ranking among the top engineering colleges in India.',
    website: 'https://home.iitd.ac.in', accreditation: 'NAAC A++', total_students: 8500,
    exam: 'JEE Advanced', min_rank: 1, max_rank: 150,
    tags: ['Engineering', 'Research', 'IIT'],
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 years', fees: 215000, seats: 100 },
      { name: 'B.Tech Electronics', duration: '4 years', fees: 215000, seats: 90 },
      { name: 'B.Tech Civil Engineering', duration: '4 years', fees: 215000, seats: 80 },
      { name: 'M.Tech', duration: '2 years', fees: 48000, seats: 180 },
      { name: 'MBA', duration: '2 years', fees: 400000, seats: 60 },
    ],
    placement: { percentage: 97, avg_package: 1950000, highest_package: 18000000, top_recruiters: ['Google', 'Microsoft', 'Flipkart', 'JP Morgan', 'BCG'] },
    reviews: [
      { user_name: 'Ankita R.', rating: 5, comment: 'Exceptional faculty and great campus life in the capital city.', created_at: '2024-03-01' },
      { user_name: 'Vikram T.', rating: 4, comment: 'World-class labs and research infrastructure.', created_at: '2024-02-14' },
    ],
  },
  {
    name: 'Indian Institute of Technology Madras', short_name: 'IIT Madras',
    location: 'Chennai, Tamil Nadu', city: 'Chennai', state: 'Tamil Nadu',
    fees: 225000, rating: 4.9, type: 'Government', established: 1959,
    image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&q=80',
    description: 'IIT Madras is India\'s #1 ranked engineering institution set inside a forest campus. It is the top-ranked engineering college in the NIRF rankings for 5 consecutive years.',
    website: 'https://www.iitm.ac.in', accreditation: 'NAAC A++', total_students: 9000,
    exam: 'JEE Advanced', min_rank: 1, max_rank: 80,
    tags: ['Engineering', 'Research', 'IIT'],
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 years', fees: 225000, seats: 90 },
      { name: 'B.Tech Aerospace Engineering', duration: '4 years', fees: 225000, seats: 50 },
      { name: 'B.Tech Naval Architecture', duration: '4 years', fees: 225000, seats: 40 },
      { name: 'M.Tech', duration: '2 years', fees: 50000, seats: 300 },
      { name: 'PhD', duration: '4-5 years', fees: 30000, seats: 200 },
    ],
    placement: { percentage: 99, avg_package: 2300000, highest_package: 25000000, top_recruiters: ['Google', 'Apple', 'Microsoft', 'ISRO', 'DRDO'] },
    reviews: [
      { user_name: 'Vijay R.', rating: 5, comment: 'India\'s best. The forest campus is breathtaking. Research is world-class.', created_at: '2024-03-22' },
      { user_name: 'Ananya P.', rating: 5, comment: 'NIRF #1 for a reason. Exceptional faculty and research output.', created_at: '2024-02-12' },
    ],
  },
  {
    name: 'BITS Pilani', short_name: 'BITS Pilani',
    location: 'Pilani, Rajasthan', city: 'Pilani', state: 'Rajasthan',
    fees: 550000, rating: 4.6, type: 'Private', established: 1964,
    image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80',
    description: 'BITS Pilani is a private university known for its dual degree programmes and strong industry connections. It has a unique WILP programme for working professionals.',
    website: 'https://www.bits-pilani.ac.in', accreditation: 'NAAC A', total_students: 6000,
    exam: 'BITSAT', min_rank: 1, max_rank: 300,
    tags: ['Engineering', 'Private', 'BITS'],
    courses: [
      { name: 'B.E. Computer Science', duration: '4 years', fees: 550000, seats: 120 },
      { name: 'B.E. Electronics', duration: '4 years', fees: 550000, seats: 100 },
      { name: 'B.Pharm', duration: '4 years', fees: 500000, seats: 60 },
      { name: 'M.E.', duration: '2 years', fees: 200000, seats: 80 },
      { name: 'MBA', duration: '2 years', fees: 600000, seats: 60 },
    ],
    placement: { percentage: 95, avg_package: 1600000, highest_package: 15000000, top_recruiters: ['Samsung', 'Qualcomm', 'Oracle', 'Schlumberger', 'Adobe'] },
    reviews: [
      { user_name: 'Neha G.', rating: 5, comment: 'The WILP program is amazing for working professionals. Great faculty.', created_at: '2024-03-10' },
      { user_name: 'Saurabh P.', rating: 4, comment: 'Best private engineering college in India. Strong alumni network.', created_at: '2024-01-25' },
    ],
  },
  {
    name: 'National Institute of Technology Trichy', short_name: 'NIT Trichy',
    location: 'Tiruchirappalli, Tamil Nadu', city: 'Tiruchirappalli', state: 'Tamil Nadu',
    fees: 145000, rating: 4.5, type: 'Government', established: 1964,
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80',
    description: 'NIT Trichy is consistently ranked as the top NIT in India. Known for excellent placement records and quality education in engineering and technology.',
    website: 'https://www.nitt.edu', accreditation: 'NAAC A++', total_students: 7000,
    exam: 'JEE Main', min_rank: 1000, max_rank: 5000,
    tags: ['Engineering', 'NIT', 'Government'],
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 years', fees: 145000, seats: 90 },
      { name: 'B.Tech Mechanical', duration: '4 years', fees: 145000, seats: 80 },
      { name: 'B.Tech Chemical Engineering', duration: '4 years', fees: 145000, seats: 60 },
      { name: 'M.Tech', duration: '2 years', fees: 40000, seats: 150 },
      { name: 'MBA', duration: '2 years', fees: 300000, seats: 60 },
    ],
    placement: { percentage: 93, avg_package: 1200000, highest_package: 12000000, top_recruiters: ['TCS', 'Infosys', 'Wipro', 'L&T', 'Cognizant'] },
    reviews: [
      { user_name: 'Karthik S.', rating: 5, comment: 'Best NIT in India. Great faculty and excellent placement support.', created_at: '2024-02-28' },
      { user_name: 'Divya L.', rating: 4, comment: 'Value for money education. Strong alumni base.', created_at: '2024-01-15' },
    ],
  },
  {
    name: 'Vellore Institute of Technology', short_name: 'VIT Vellore',
    location: 'Vellore, Tamil Nadu', city: 'Vellore', state: 'Tamil Nadu',
    fees: 380000, rating: 4.2, type: 'Private', established: 1984,
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    description: 'VIT Vellore is one of the most popular private engineering colleges with a massive campus and strong industry connections.',
    website: 'https://vit.ac.in', accreditation: 'NAAC A++', total_students: 40000,
    exam: 'VITEEE', min_rank: 1, max_rank: 50000,
    tags: ['Engineering', 'Private', 'VIT'],
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 years', fees: 380000, seats: 600 },
      { name: 'B.Tech IT', duration: '4 years', fees: 380000, seats: 300 },
      { name: 'B.Tech Biotech', duration: '4 years', fees: 350000, seats: 120 },
      { name: 'M.Tech', duration: '2 years', fees: 150000, seats: 400 },
      { name: 'MBA', duration: '2 years', fees: 500000, seats: 180 },
    ],
    placement: { percentage: 85, avg_package: 700000, highest_package: 8000000, top_recruiters: ['TCS', 'Infosys', 'Wipro', 'CTS', 'HCL'] },
    reviews: [
      { user_name: 'Arjun M.', rating: 4, comment: 'Great campus life and decent placements.', created_at: '2024-03-05' },
      { user_name: 'Sneha R.', rating: 4, comment: 'Good college for average students. International exposure is a plus.', created_at: '2024-02-10' },
    ],
  },
  {
    name: 'Delhi Technological University', short_name: 'DTU',
    location: 'New Delhi, Delhi', city: 'New Delhi', state: 'Delhi',
    fees: 175000, rating: 4.3, type: 'Government', established: 1941,
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
    description: 'DTU is a premier state university in Delhi with a strong focus on engineering and technology, offering excellent placement opportunities.',
    website: 'https://dtu.ac.in', accreditation: 'NAAC A', total_students: 13000,
    exam: 'JEE Main', min_rank: 5000, max_rank: 20000,
    tags: ['Engineering', 'Government', 'Delhi'],
    courses: [
      { name: 'B.Tech Software Engineering', duration: '4 years', fees: 175000, seats: 120 },
      { name: 'B.Tech Electronics', duration: '4 years', fees: 175000, seats: 100 },
      { name: 'B.Tech Mathematics & Computing', duration: '4 years', fees: 175000, seats: 80 },
      { name: 'M.Tech', duration: '2 years', fees: 80000, seats: 200 },
      { name: 'MBA', duration: '2 years', fees: 350000, seats: 120 },
    ],
    placement: { percentage: 90, avg_package: 900000, highest_package: 10000000, top_recruiters: ['Microsoft', 'Amazon', 'Paytm', 'Zomato', 'Byju\'s'] },
    reviews: [
      { user_name: 'Rohan K.', rating: 4, comment: 'Great value for Delhi students. Strong tech placements.', created_at: '2024-03-12' },
      { user_name: 'Meera J.', rating: 4, comment: 'Excellent college for aspiring software engineers in Delhi.', created_at: '2024-01-30' },
    ],
  },
  {
    name: 'Manipal Institute of Technology', short_name: 'MIT Manipal',
    location: 'Manipal, Karnataka', city: 'Manipal', state: 'Karnataka',
    fees: 420000, rating: 4.1, type: 'Private', established: 1957,
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80',
    description: 'MIT Manipal is one of India\'s oldest private engineering colleges with a beautiful coastal campus and diverse student community.',
    website: 'https://manipal.edu/mit.html', accreditation: 'NAAC A++', total_students: 15000,
    exam: 'MET', min_rank: 1, max_rank: 40000,
    tags: ['Engineering', 'Private', 'Karnataka'],
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 years', fees: 420000, seats: 300 },
      { name: 'B.Tech Mechatronics', duration: '4 years', fees: 420000, seats: 120 },
      { name: 'B.Tech Information Technology', duration: '4 years', fees: 420000, seats: 200 },
      { name: 'M.Tech', duration: '2 years', fees: 180000, seats: 150 },
    ],
    placement: { percentage: 82, avg_package: 650000, highest_package: 7000000, top_recruiters: ['Infosys', 'Wipro', 'TCS', 'Capgemini', 'Accenture'] },
    reviews: [
      { user_name: 'Aakash T.', rating: 4, comment: 'Beautiful campus and great student life.', created_at: '2024-03-08' },
      { user_name: 'Pooja N.', rating: 4, comment: 'International exposure and great infrastructure.', created_at: '2024-02-05' },
    ],
  },
  {
    name: 'SRM Institute of Science and Technology', short_name: 'SRM IST',
    location: 'Chennai, Tamil Nadu', city: 'Chennai', state: 'Tamil Nadu',
    fees: 320000, rating: 3.9, type: 'Private', established: 1985,
    image: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=800&q=80',
    description: 'SRM IST is one of the largest private universities in India with multiple campuses and strong industry ties with Chennai\'s IT sector.',
    website: 'https://www.srmist.edu.in', accreditation: 'NAAC A++', total_students: 50000,
    exam: 'SRMJEEE', min_rank: 1, max_rank: 100000,
    tags: ['Engineering', 'Private', 'Tamil Nadu'],
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 years', fees: 320000, seats: 800 },
      { name: 'B.Tech AI & ML', duration: '4 years', fees: 350000, seats: 200 },
      { name: 'B.Tech Biomedical', duration: '4 years', fees: 300000, seats: 100 },
      { name: 'BBA', duration: '3 years', fees: 250000, seats: 200 },
      { name: 'M.Tech', duration: '2 years', fees: 150000, seats: 300 },
    ],
    placement: { percentage: 80, avg_package: 550000, highest_package: 5000000, top_recruiters: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra'] },
    reviews: [
      { user_name: 'Suresh M.', rating: 4, comment: 'Good college with many opportunities. Campus is huge.', created_at: '2024-03-20' },
      { user_name: 'Lavanya S.', rating: 3, comment: 'Average college but good placement support from TPO.', created_at: '2024-02-18' },
    ],
  },
  {
    name: 'Jadavpur University', short_name: 'JU Kolkata',
    location: 'Kolkata, West Bengal', city: 'Kolkata', state: 'West Bengal',
    fees: 45000, rating: 4.4, type: 'Government', established: 1955,
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&q=80',
    description: 'Jadavpur University is one of the most prestigious technical universities in India, renowned for academic freedom and research culture.',
    website: 'https://jadavpuruniversity.in', accreditation: 'NAAC A++', total_students: 16000,
    exam: 'WBJEE', min_rank: 1, max_rank: 500,
    tags: ['Engineering', 'Government', 'West Bengal'],
    courses: [
      { name: 'B.E. Computer Science', duration: '4 years', fees: 45000, seats: 60 },
      { name: 'B.E. Electrical Engineering', duration: '4 years', fees: 45000, seats: 80 },
      { name: 'B.E. Civil Engineering', duration: '4 years', fees: 45000, seats: 60 },
      { name: 'M.E.', duration: '2 years', fees: 20000, seats: 150 },
      { name: 'PhD', duration: '4-5 years', fees: 15000, seats: 100 },
    ],
    placement: { percentage: 88, avg_package: 800000, highest_package: 8000000, top_recruiters: ['TCS', 'Wipro', 'Microsoft', 'Samsung R&D', 'Infosys'] },
    reviews: [
      { user_name: 'Sourav D.', rating: 5, comment: 'Best value college in India. Nearly free education with great quality.', created_at: '2024-03-02' },
      { user_name: 'Rupali B.', rating: 4, comment: 'Great academic culture. Very affordable fees.', created_at: '2024-02-08' },
    ],
  },
  {
    name: 'Amity University', short_name: 'Amity',
    location: 'Noida, Uttar Pradesh', city: 'Noida', state: 'Uttar Pradesh',
    fees: 450000, rating: 3.7, type: 'Private', established: 2005,
    image: 'https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=800&q=80',
    description: 'Amity University is one of the largest private universities in India with campuses across the country, offering diverse programs.',
    website: 'https://www.amity.edu', accreditation: 'NAAC A+', total_students: 125000,
    exam: 'AMUEEE', min_rank: 1, max_rank: 200000,
    tags: ['Private', 'Noida', 'MBA'],
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 years', fees: 450000, seats: 500 },
      { name: 'BBA', duration: '3 years', fees: 350000, seats: 400 },
      { name: 'LLB', duration: '5 years', fees: 400000, seats: 200 },
      { name: 'B.Sc Psychology', duration: '3 years', fees: 250000, seats: 150 },
      { name: 'MBA', duration: '2 years', fees: 650000, seats: 300 },
    ],
    placement: { percentage: 75, avg_package: 450000, highest_package: 4000000, top_recruiters: ['Deloitte', 'KPMG', 'Wipro', 'HCL', 'Genpact'] },
    reviews: [
      { user_name: 'Ritesh G.', rating: 4, comment: 'Great infrastructure and good brand name.', created_at: '2024-03-18' },
      { user_name: 'Prachi S.', rating: 3, comment: 'Good for MBA. Engineering placements are average.', created_at: '2024-01-22' },
    ],
  },
  {
    name: 'PSG College of Technology', short_name: 'PSG Tech',
    location: 'Coimbatore, Tamil Nadu', city: 'Coimbatore', state: 'Tamil Nadu',
    fees: 120000, rating: 4.2, type: 'Private', established: 1951,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    description: 'PSG College of Technology is a renowned autonomous institution in Coimbatore, one of the oldest and most respected engineering colleges in Tamil Nadu.',
    website: 'https://www.psgtech.edu', accreditation: 'NAAC A+', total_students: 8000,
    exam: 'TNEA', min_rank: 1, max_rank: 2000,
    tags: ['Engineering', 'Tamil Nadu', 'Autonomous'],
    courses: [
      { name: 'B.E. Computer Science', duration: '4 years', fees: 120000, seats: 120 },
      { name: 'B.E. Mechanical', duration: '4 years', fees: 120000, seats: 100 },
      { name: 'B.E. Automobile', duration: '4 years', fees: 120000, seats: 60 },
      { name: 'M.E.', duration: '2 years', fees: 60000, seats: 80 },
      { name: 'MBA', duration: '2 years', fees: 180000, seats: 60 },
    ],
    placement: { percentage: 87, avg_package: 600000, highest_package: 6000000, top_recruiters: ['Robert Bosch', 'TVS Motors', 'CTS', 'Infosys', 'Amazon'] },
    reviews: [
      { user_name: 'Bharath K.', rating: 4, comment: 'Excellent college with strong industrial connections.', created_at: '2024-03-14' },
      { user_name: 'Kavitha M.', rating: 4, comment: 'Great faculty and placement support.', created_at: '2024-02-22' },
    ],
  },
];

async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log('🌱 Starting database seed...\n');

    for (const college of colleges) {
      // Insert college
      const { rows } = await client.query(
        `INSERT INTO colleges
          (name, short_name, location, city, state, fees, rating, type, established,
           image, description, website, accreditation, total_students, exam, min_rank, max_rank, tags)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
         RETURNING id`,
        [
          college.name, college.short_name, college.location, college.city,
          college.state, college.fees, college.rating, college.type,
          college.established, college.image, college.description,
          college.website, college.accreditation, college.total_students,
          college.exam, college.min_rank, college.max_rank, college.tags,
        ]
      );
      const collegeId = rows[0].id;

      // Insert courses
      for (const course of college.courses) {
        await client.query(
          `INSERT INTO courses (college_id, name, duration, fees, seats)
           VALUES ($1, $2, $3, $4, $5)`,
          [collegeId, course.name, course.duration, course.fees, course.seats]
        );
      }

      // Insert placement
      await client.query(
        `INSERT INTO placements (college_id, percentage, avg_package, highest_package, top_recruiters)
         VALUES ($1, $2, $3, $4, $5)`,
        [collegeId, college.placement.percentage, college.placement.avg_package,
         college.placement.highest_package, college.placement.top_recruiters]
      );

      // Insert reviews
      for (const review of college.reviews) {
        await client.query(
          `INSERT INTO reviews (college_id, user_name, rating, comment, created_at)
           VALUES ($1, $2, $3, $4, $5)`,
          [collegeId, review.user_name, review.rating, review.comment, review.created_at]
        );
      }

      console.log(`  ✅ Seeded: ${college.name}`);
    }

    await client.query('COMMIT');
    console.log('\n🎉 Database seeded successfully!');
    console.log(`   → ${colleges.length} colleges inserted`);
    console.log(`   → ${colleges.reduce((a, c) => a + c.courses.length, 0)} courses inserted`);
    console.log(`   → ${colleges.reduce((a, c) => a + c.reviews.length, 0)} reviews inserted`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
