export const profile = {
  name: 'Kartik Kasaudhan',
  title: 'Java Backend Developer',
  city: 'Gonda, Uttar Pradesh',
  cityCode: 'GDA', // display code for the ticket, not an official airport code
  email: 'kartikgupta3105@gmail.com',
  phone: '+91 8810900579',
  linkedin: 'https://www.linkedin.com/in/kartik-kasaudhan-95941725b/',
  github: 'https://github.com/KartikGupta31',
  leetcode: 'https://leetcode.com/u/Kartik_g31/',
  summary:
  'MCA student and aspiring Java Backend Developer with a strong foundation in Java, Data Structures, and Object-Oriented Programming. Skilled in building backend applications using Spring Boot, REST APIs, and database technologies. Passionate about designing efficient, secure, and scalable software solutions while continuously strengthening problem-solving and development skills.',
  softSkills: ['Problem-Solving', 'Communication', 'Teamwork', 'Adaptability', 'Leadership', 'Quick Learner'],
}

export const RESUME_URL = '/Kartik_Kasaudhan_Resume.pdf'
export const RESUME_NAME = 'Kartik_Kasaudhan_Resume.pdf'

export interface Project {
  flight: string
  title: string
  stack: string[]
  highlights: string[]
  repo?: string // add a URL to show a repo link
  demo?: string // add a URL to show a demo link (status becomes ON TIME / LIVE)
}

export const projects: Project[] = [
  {
    flight: 'KK-101',
    title: 'Universal Fit – Smart Clothing Size Recommendation Platform',
    stack: ['Java', 'Spring Boot', 'React', 'MongoDB', 'Python', 'FastAPI', 'Redis', 'Docker'],
    highlights: [
      'Developed a clothing size recommendation platform that helps users find suitable sizes across brands using body measurements and brand-specific size charts.',
      'Built REST APIs for authentication, measurement management, brand data, and size recommendations using Java and Spring Boot.',
      'Implemented JWT authentication, role-based access control, and measurement consent.',
      'Integrated a Python FastAPI recommendation engine and MongoDB for user profiles, brand size charts, recommendations, and feedback.',
      'Developed admin functionality for brand management and size-chart verification.',
    ],
  },
  {
    flight: 'KK-102',
    title: 'Car Sales Analytics and AI Recommendation System',
    stack: ['Java', 'Spring Boot', 'MongoDB', 'Python'],
    highlights: [
      'Built a production-style Car Sales Analytics and AI Recommendation System using Java, Spring Boot, MongoDB, Spring Security, JWT, and Python, enabling secure management of inventory, sales, and customer-centric recommendations.',
      'Implemented role-based access control (ADMIN/USER), JWT authentication, and global exception handling, while exposing documented REST APIs through OpenAPI.',
      'Designed analytics endpoints using MongoDB aggregation pipelines to generate revenue insights, top-selling brand reports, monthly sales trends, and fuel-type performance metrics.',
      'Integrated a Python Flask AI microservice to recommend cars based on budget, fuel type, seating capacity, and body type, and containerized the system with Docker for easier deployment.',
    ],
  },
  {
    flight: 'KK-103',
    title: 'Journal Entry Management System',
    stack: ['Java', 'Spring Boot', 'MongoDB'],
    highlights: [
      'Developed a secure journal management application enabling users to create, read, update, and delete journal entries through RESTful APIs.',
      'Implemented authentication and authorization to ensure secure access to journal data and improve application reliability and privacy.',
      'Integrated MongoDB for efficient storage and retrieval of user-specific journal entries, enabling smooth backend data management.',
    ],
  },
]

export const flightLog = [
  { code: 'EDU-02', kind: 'Education', title: 'Master of Computer Applications (MCA)', place: 'Vellore Institute of Technology, Bhopal', period: '2025–2027', detail: '', status: 'IN FLIGHT' },
  { code: 'EDU-01', kind: 'Education', title: 'Bachelor of Computer Applications (BCA)', place: 'Jhunjhunwala P.G. College, Ayodhya', period: '2021–2024', detail: '', status: 'LANDED' },
  { code: 'CRT-01', kind: 'Certification', title: 'Git & GitHub Bootcamp', place: 'LetsUpgrade', period: '', detail: 'Certificate No. LUEGGFEB126280', status: 'LANDED' },
]

export interface Tag { code: string; name: string; category: string; context: string }

const t = (code: string, name: string, category: string, context = ''): Tag => ({ code, name, category, context })
const UF = 'Universal Fit', CS = 'Car Sales Analytics', JE = 'Journal Entry System'
const used = (...p: string[]) => 'Used in ' + p.join(', ')

export const tags: Tag[] = [
  t('JVA', 'Java', 'Language', used(UF, CS, JE)),
  t('PYT', 'Python', 'Language', used(UF, CS)),
  t('DSA', 'Data Structures & Algorithms', 'Core Concept'),
  t('OOP', 'Object-Oriented Programming', 'Core Concept'),
  t('DBM', 'DBMS', 'Core Concept'),
  t('OPS', 'Operating Systems', 'Core Concept'),
  t('SDB', 'System Design Basics', 'Core Concept'),
  t('SBT', 'Spring Boot', 'Backend', used(UF, CS, JE)),
  t('SEC', 'Spring Security', 'Backend', used(CS)),
  t('HBN', 'Hibernate', 'Backend'),
  t('API', 'REST API Development', 'Backend', used(UF, CS, JE)),
  t('MDB', 'MongoDB', 'Database', used(UF, CS, JE)),
  t('SQL', 'MySQL', 'Database'),
  t('RDS', 'Redis', 'Caching', used(UF)),
  t('MVN', 'Maven', 'Tool'),
  t('GIT', 'Git', 'Tool', 'Certified: Git & GitHub Bootcamp'),
  t('DKR', 'Docker', 'Tool', used(UF, CS)),
  t('PMN', 'Postman', 'Tool'),
  t('JUT', 'JUnit', 'Testing'),
  t('MCK', 'Mockito', 'Testing'),
  t('RCT', 'React', 'Project Stack', used(UF)),
  t('FAP', 'FastAPI', 'Project Stack', used(UF)),
  t('FLK', 'Flask', 'Project Stack', used(CS)),
  t('JWT', 'JWT Authentication', 'Project Stack', used(UF, CS)),
  t('OAS', 'OpenAPI', 'Project Stack', used(CS)),
]
