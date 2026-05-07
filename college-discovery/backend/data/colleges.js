const colleges = [
  {
    id: 1,
    name: "Indian Institute of Technology Bombay",
    short_name: "IIT Bombay",
    location: "Mumbai, Maharashtra",
    city: "Mumbai",
    state: "Maharashtra",
    fees: 220000,
    rating: 4.8,
    type: "Government",
    established: 1958,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    description: "IIT Bombay is one of India's premier engineering institutions, known for cutting-edge research and world-class faculty. Located in the heart of Mumbai, it offers unparalleled industry connections.",
    website: "https://www.iitb.ac.in",
    accreditation: "NAAC A++",
    total_students: 10000,
    placement_percentage: 98,
    avg_package: 2100000,
    highest_package: 20000000,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 220000, seats: 120 },
      { name: "B.Tech Electrical Engineering", duration: "4 years", fees: 220000, seats: 100 },
      { name: "B.Tech Mechanical Engineering", duration: "4 years", fees: 220000, seats: 80 },
      { name: "M.Tech", duration: "2 years", fees: 50000, seats: 200 },
      { name: "PhD", duration: "4-5 years", fees: 30000, seats: 150 }
    ],
    placements: {
      percentage: 98,
      avg_package: 2100000,
      highest_package: 20000000,
      top_recruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs", "McKinsey"]
    },
    reviews: [
      { user: "Rahul S.", rating: 5, comment: "Best college experience. Faculty is world-class and placements are exceptional.", date: "2024-03-15" },
      { user: "Priya M.", rating: 5, comment: "Infrastructure is amazing, research opportunities are endless.", date: "2024-02-20" },
      { user: "Aditya K.", rating: 4, comment: "Tough curriculum but totally worth it. Got placed at Google.", date: "2024-01-10" }
    ],
    exam: "JEE Advanced",
    min_rank: 1,
    max_rank: 100,
    tags: ["Engineering", "Research", "IIT"]
  },
  {
    id: 2,
    name: "Indian Institute of Technology Delhi",
    short_name: "IIT Delhi",
    location: "New Delhi, Delhi",
    city: "New Delhi",
    state: "Delhi",
    fees: 215000,
    rating: 4.8,
    type: "Government",
    established: 1961,
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
    description: "IIT Delhi is a public technical university located in New Delhi, India. It is recognized as an Institute of National Importance and consistently ranks among the top engineering colleges in India.",
    website: "https://home.iitd.ac.in",
    accreditation: "NAAC A++",
    total_students: 8500,
    placement_percentage: 97,
    avg_package: 1950000,
    highest_package: 18000000,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 215000, seats: 100 },
      { name: "B.Tech Electronics", duration: "4 years", fees: 215000, seats: 90 },
      { name: "B.Tech Civil Engineering", duration: "4 years", fees: 215000, seats: 80 },
      { name: "M.Tech", duration: "2 years", fees: 48000, seats: 180 },
      { name: "MBA", duration: "2 years", fees: 400000, seats: 60 }
    ],
    placements: {
      percentage: 97,
      avg_package: 1950000,
      highest_package: 18000000,
      top_recruiters: ["Google", "Microsoft", "Flipkart", "JP Morgan", "BCG"]
    },
    reviews: [
      { user: "Ankita R.", rating: 5, comment: "Exceptional faculty and great campus life in the capital city.", date: "2024-03-01" },
      { user: "Vikram T.", rating: 4, comment: "World-class labs and research infrastructure. Highly recommended.", date: "2024-02-14" }
    ],
    exam: "JEE Advanced",
    min_rank: 1,
    max_rank: 150,
    tags: ["Engineering", "Research", "IIT"]
  },
  {
    id: 3,
    name: "BITS Pilani",
    short_name: "BITS Pilani",
    location: "Pilani, Rajasthan",
    city: "Pilani",
    state: "Rajasthan",
    fees: 550000,
    rating: 4.6,
    type: "Private",
    established: 1964,
    image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80",
    description: "BITS Pilani is a private university known for its dual degree programmes and strong industry connections. It has a unique WILP programme for working professionals.",
    website: "https://www.bits-pilani.ac.in",
    accreditation: "NAAC A",
    total_students: 6000,
    placement_percentage: 95,
    avg_package: 1600000,
    highest_package: 15000000,
    courses: [
      { name: "B.E. Computer Science", duration: "4 years", fees: 550000, seats: 120 },
      { name: "B.E. Electronics", duration: "4 years", fees: 550000, seats: 100 },
      { name: "B.Pharm", duration: "4 years", fees: 500000, seats: 60 },
      { name: "M.E.", duration: "2 years", fees: 200000, seats: 80 },
      { name: "MBA", duration: "2 years", fees: 600000, seats: 60 }
    ],
    placements: {
      percentage: 95,
      avg_package: 1600000,
      highest_package: 15000000,
      top_recruiters: ["Samsung", "Qualcomm", "Oracle", "Schlumberger", "Adobe"]
    },
    reviews: [
      { user: "Neha G.", rating: 5, comment: "The WILP program is amazing for working professionals. Great faculty.", date: "2024-03-10" },
      { user: "Saurabh P.", rating: 4, comment: "Best private engineering college in India. Strong alumni network.", date: "2024-01-25" }
    ],
    exam: "BITSAT",
    min_rank: 1,
    max_rank: 300,
    tags: ["Engineering", "Private", "BITS"]
  },
  {
    id: 4,
    name: "National Institute of Technology Trichy",
    short_name: "NIT Trichy",
    location: "Tiruchirappalli, Tamil Nadu",
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    fees: 145000,
    rating: 4.5,
    type: "Government",
    established: 1964,
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80",
    description: "NIT Trichy is consistently ranked as the top NIT in India. Known for its excellent placement record and quality education in engineering and technology.",
    website: "https://www.nitt.edu",
    accreditation: "NAAC A++",
    total_students: 7000,
    placement_percentage: 93,
    avg_package: 1200000,
    highest_package: 12000000,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 145000, seats: 90 },
      { name: "B.Tech Mechanical", duration: "4 years", fees: 145000, seats: 80 },
      { name: "B.Tech Chemical Engineering", duration: "4 years", fees: 145000, seats: 60 },
      { name: "M.Tech", duration: "2 years", fees: 40000, seats: 150 },
      { name: "MBA", duration: "2 years", fees: 300000, seats: 60 }
    ],
    placements: {
      percentage: 93,
      avg_package: 1200000,
      highest_package: 12000000,
      top_recruiters: ["TCS", "Infosys", "Wipro", "L&T", "Cognizant"]
    },
    reviews: [
      { user: "Karthik S.", rating: 5, comment: "Best NIT in India. Great faculty and excellent placement support.", date: "2024-02-28" },
      { user: "Divya L.", rating: 4, comment: "Value for money education. Strong alumni base.", date: "2024-01-15" }
    ],
    exam: "JEE Main",
    min_rank: 1000,
    max_rank: 5000,
    tags: ["Engineering", "NIT", "Government"]
  },
  {
    id: 5,
    name: "Vellore Institute of Technology",
    short_name: "VIT Vellore",
    location: "Vellore, Tamil Nadu",
    city: "Vellore",
    state: "Tamil Nadu",
    fees: 380000,
    rating: 4.2,
    type: "Private",
    established: 1984,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    description: "VIT Vellore is one of the most popular private engineering colleges with a massive campus and strong industry connections. Known for its flexible curriculum and international collaborations.",
    website: "https://vit.ac.in",
    accreditation: "NAAC A++",
    total_students: 40000,
    placement_percentage: 85,
    avg_package: 700000,
    highest_package: 8000000,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 380000, seats: 600 },
      { name: "B.Tech IT", duration: "4 years", fees: 380000, seats: 300 },
      { name: "B.Tech Biotech", duration: "4 years", fees: 350000, seats: 120 },
      { name: "M.Tech", duration: "2 years", fees: 150000, seats: 400 },
      { name: "MBA", duration: "2 years", fees: 500000, seats: 180 }
    ],
    placements: {
      percentage: 85,
      avg_package: 700000,
      highest_package: 8000000,
      top_recruiters: ["TCS", "Infosys", "Wipro", "CTS", "HCL"]
    },
    reviews: [
      { user: "Arjun M.", rating: 4, comment: "Great campus life and decent placements. VITEEE is easier to crack.", date: "2024-03-05" },
      { user: "Sneha R.", rating: 4, comment: "Good college for average students. International exposure is a plus.", date: "2024-02-10" }
    ],
    exam: "VITEEE",
    min_rank: 1,
    max_rank: 50000,
    tags: ["Engineering", "Private", "VIT"]
  },
  {
    id: 6,
    name: "Delhi Technological University",
    short_name: "DTU",
    location: "New Delhi, Delhi",
    city: "New Delhi",
    state: "Delhi",
    fees: 175000,
    rating: 4.3,
    type: "Government",
    established: 1941,
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80",
    description: "DTU is a premier state university in Delhi with a strong focus on engineering and technology. It offers excellent placement opportunities and has strong ties with Delhi's tech industry.",
    website: "https://dtu.ac.in",
    accreditation: "NAAC A",
    total_students: 13000,
    placement_percentage: 90,
    avg_package: 900000,
    highest_package: 10000000,
    courses: [
      { name: "B.Tech Software Engineering", duration: "4 years", fees: 175000, seats: 120 },
      { name: "B.Tech Electronics", duration: "4 years", fees: 175000, seats: 100 },
      { name: "B.Tech Mathematics & Computing", duration: "4 years", fees: 175000, seats: 80 },
      { name: "M.Tech", duration: "2 years", fees: 80000, seats: 200 },
      { name: "MBA", duration: "2 years", fees: 350000, seats: 120 }
    ],
    placements: {
      percentage: 90,
      avg_package: 900000,
      highest_package: 10000000,
      top_recruiters: ["Microsoft", "Amazon", "Paytm", "Zomato", "Byju's"]
    },
    reviews: [
      { user: "Rohan K.", rating: 4, comment: "Great value for Delhi students. Strong tech placements.", date: "2024-03-12" },
      { user: "Meera J.", rating: 4, comment: "Excellent college for aspiring software engineers in Delhi.", date: "2024-01-30" }
    ],
    exam: "JEE Main",
    min_rank: 5000,
    max_rank: 20000,
    tags: ["Engineering", "Government", "Delhi"]
  },
  {
    id: 7,
    name: "Manipal Institute of Technology",
    short_name: "MIT Manipal",
    location: "Manipal, Karnataka",
    city: "Manipal",
    state: "Karnataka",
    fees: 420000,
    rating: 4.1,
    type: "Private",
    established: 1957,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
    description: "MIT Manipal is one of India's oldest private engineering colleges with a beautiful coastal campus. Known for its international-level infrastructure and diverse student community.",
    website: "https://manipal.edu/mit.html",
    accreditation: "NAAC A++",
    total_students: 15000,
    placement_percentage: 82,
    avg_package: 650000,
    highest_package: 7000000,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 420000, seats: 300 },
      { name: "B.Tech Mechatronics", duration: "4 years", fees: 420000, seats: 120 },
      { name: "B.Tech Information Technology", duration: "4 years", fees: 420000, seats: 200 },
      { name: "M.Tech", duration: "2 years", fees: 180000, seats: 150 }
    ],
    placements: {
      percentage: 82,
      avg_package: 650000,
      highest_package: 7000000,
      top_recruiters: ["Infosys", "Wipro", "TCS", "Capgemini", "Accenture"]
    },
    reviews: [
      { user: "Aakash T.", rating: 4, comment: "Beautiful campus and great student life. Good placements too.", date: "2024-03-08" },
      { user: "Pooja N.", rating: 4, comment: "International exposure and great infrastructure. Loved it here.", date: "2024-02-05" }
    ],
    exam: "MET",
    min_rank: 1,
    max_rank: 40000,
    tags: ["Engineering", "Private", "Karnataka"]
  },
  {
    id: 8,
    name: "SRM Institute of Science and Technology",
    short_name: "SRM IST",
    location: "Chennai, Tamil Nadu",
    city: "Chennai",
    state: "Tamil Nadu",
    fees: 320000,
    rating: 3.9,
    type: "Private",
    established: 1985,
    image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=800&q=80",
    description: "SRM IST is one of the largest private universities in India with multiple campuses. It offers a wide range of programs and has strong industry ties with Chennai's IT sector.",
    website: "https://www.srmist.edu.in",
    accreditation: "NAAC A++",
    total_students: 50000,
    placement_percentage: 80,
    avg_package: 550000,
    highest_package: 5000000,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 320000, seats: 800 },
      { name: "B.Tech AI & ML", duration: "4 years", fees: 350000, seats: 200 },
      { name: "B.Tech Biomedical", duration: "4 years", fees: 300000, seats: 100 },
      { name: "BBA", duration: "3 years", fees: 250000, seats: 200 },
      { name: "M.Tech", duration: "2 years", fees: 150000, seats: 300 }
    ],
    placements: {
      percentage: 80,
      avg_package: 550000,
      highest_package: 5000000,
      top_recruiters: ["TCS", "Infosys", "Wipro", "HCL", "Tech Mahindra"]
    },
    reviews: [
      { user: "Suresh M.", rating: 4, comment: "Good college with many opportunities. Campus is huge.", date: "2024-03-20" },
      { user: "Lavanya S.", rating: 3, comment: "Average college but good placement support from TPO.", date: "2024-02-18" }
    ],
    exam: "SRMJEEE",
    min_rank: 1,
    max_rank: 100000,
    tags: ["Engineering", "Private", "Tamil Nadu"]
  },
  {
    id: 9,
    name: "Indian Institute of Technology Madras",
    short_name: "IIT Madras",
    location: "Chennai, Tamil Nadu",
    city: "Chennai",
    state: "Tamil Nadu",
    fees: 225000,
    rating: 4.9,
    type: "Government",
    established: 1959,
    image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&q=80",
    description: "IIT Madras is India's #1 ranked engineering institution set inside a forest campus with deer roaming freely. It is the top-ranked engineering college in the NIRF rankings for 5 consecutive years.",
    website: "https://www.iitm.ac.in",
    accreditation: "NAAC A++",
    total_students: 9000,
    placement_percentage: 99,
    avg_package: 2300000,
    highest_package: 25000000,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 225000, seats: 90 },
      { name: "B.Tech Aerospace Engineering", duration: "4 years", fees: 225000, seats: 50 },
      { name: "B.Tech Naval Architecture", duration: "4 years", fees: 225000, seats: 40 },
      { name: "M.Tech", duration: "2 years", fees: 50000, seats: 300 },
      { name: "PhD", duration: "4-5 years", fees: 30000, seats: 200 }
    ],
    placements: {
      percentage: 99,
      avg_package: 2300000,
      highest_package: 25000000,
      top_recruiters: ["Google", "Apple", "Microsoft", "ISRO", "DRDO"]
    },
    reviews: [
      { user: "Vijay R.", rating: 5, comment: "India's best. The forest campus is breathtaking. Research is world-class.", date: "2024-03-22" },
      { user: "Ananya P.", rating: 5, comment: "NIRF #1 for a reason. Exceptional faculty and research output.", date: "2024-02-12" }
    ],
    exam: "JEE Advanced",
    min_rank: 1,
    max_rank: 80,
    tags: ["Engineering", "Research", "IIT"]
  },
  {
    id: 10,
    name: "Amity University",
    short_name: "Amity",
    location: "Noida, Uttar Pradesh",
    city: "Noida",
    state: "Uttar Pradesh",
    fees: 450000,
    rating: 3.7,
    type: "Private",
    established: 2005,
    image: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=800&q=80",
    description: "Amity University is one of the largest private universities in India with campuses across the country. It offers diverse programs from engineering to law and business.",
    website: "https://www.amity.edu",
    accreditation: "NAAC A+",
    total_students: 125000,
    placement_percentage: 75,
    avg_package: 450000,
    highest_package: 4000000,
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 450000, seats: 500 },
      { name: "BBA", duration: "3 years", fees: 350000, seats: 400 },
      { name: "LLB", duration: "5 years", fees: 400000, seats: 200 },
      { name: "B.Sc Psychology", duration: "3 years", fees: 250000, seats: 150 },
      { name: "MBA", duration: "2 years", fees: 650000, seats: 300 }
    ],
    placements: {
      percentage: 75,
      avg_package: 450000,
      highest_package: 4000000,
      top_recruiters: ["Deloitte", "KPMG", "Wipro", "HCL", "Genpact"]
    },
    reviews: [
      { user: "Ritesh G.", rating: 4, comment: "Great infrastructure and good brand name. Decent placements.", date: "2024-03-18" },
      { user: "Prachi S.", rating: 3, comment: "Good for MBA. Engineering placements are average.", date: "2024-01-22" }
    ],
    exam: "AMUEEE",
    min_rank: 1,
    max_rank: 200000,
    tags: ["Private", "Noida", "MBA"]
  },
  {
    id: 11,
    name: "Jadavpur University",
    short_name: "JU Kolkata",
    location: "Kolkata, West Bengal",
    city: "Kolkata",
    state: "West Bengal",
    fees: 45000,
    rating: 4.4,
    type: "Government",
    established: 1955,
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&q=80",
    description: "Jadavpur University is one of the most prestigious technical universities in India. It is renowned for its academic freedom, research culture and producing some of India's greatest scientists and engineers.",
    website: "https://jadavpuruniversity.in",
    accreditation: "NAAC A++",
    total_students: 16000,
    placement_percentage: 88,
    avg_package: 800000,
    highest_package: 8000000,
    courses: [
      { name: "B.E. Computer Science", duration: "4 years", fees: 45000, seats: 60 },
      { name: "B.E. Electrical Engineering", duration: "4 years", fees: 45000, seats: 80 },
      { name: "B.E. Civil Engineering", duration: "4 years", fees: 45000, seats: 60 },
      { name: "M.E.", duration: "2 years", fees: 20000, seats: 150 },
      { name: "PhD", duration: "4-5 years", fees: 15000, seats: 100 }
    ],
    placements: {
      percentage: 88,
      avg_package: 800000,
      highest_package: 8000000,
      top_recruiters: ["TCS", "Wipro", "Microsoft", "Samsung R&D", "Infosys"]
    },
    reviews: [
      { user: "Sourav D.", rating: 5, comment: "Best value college in India. Nearly free education with great quality.", date: "2024-03-02" },
      { user: "Rupali B.", rating: 4, comment: "Great academic culture. Very affordable fees for excellent education.", date: "2024-02-08" }
    ],
    exam: "WBJEE",
    min_rank: 1,
    max_rank: 500,
    tags: ["Engineering", "Government", "West Bengal"]
  },
  {
    id: 12,
    name: "PSG College of Technology",
    short_name: "PSG Tech",
    location: "Coimbatore, Tamil Nadu",
    city: "Coimbatore",
    state: "Tamil Nadu",
    fees: 120000,
    rating: 4.2,
    type: "Private",
    established: 1951,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    description: "PSG College of Technology is a renowned autonomous institution in Coimbatore. It is one of the oldest and most respected engineering colleges in Tamil Nadu with strong industry connections.",
    website: "https://www.psgtech.edu",
    accreditation: "NAAC A+",
    total_students: 8000,
    placement_percentage: 87,
    avg_package: 600000,
    highest_package: 6000000,
    courses: [
      { name: "B.E. Computer Science", duration: "4 years", fees: 120000, seats: 120 },
      { name: "B.E. Mechanical", duration: "4 years", fees: 120000, seats: 100 },
      { name: "B.E. Automobile", duration: "4 years", fees: 120000, seats: 60 },
      { name: "M.E.", duration: "2 years", fees: 60000, seats: 80 },
      { name: "MBA", duration: "2 years", fees: 180000, seats: 60 }
    ],
    placements: {
      percentage: 87,
      avg_package: 600000,
      highest_package: 6000000,
      top_recruiters: ["Robert Bosch", "TVS Motors", "CTS", "Infosys", "Amazon"]
    },
    reviews: [
      { user: "Bharath K.", rating: 4, comment: "Excellent college with strong industrial connections. Coimbatore is a great city.", date: "2024-03-14" },
      { user: "Kavitha M.", rating: 4, comment: "Great faculty and placement support. Good for mechanical and auto engineering.", date: "2024-02-22" }
    ],
    exam: "TNEA",
    min_rank: 1,
    max_rank: 2000,
    tags: ["Engineering", "Tamil Nadu", "Autonomous"]
  }
];

module.exports = colleges;
