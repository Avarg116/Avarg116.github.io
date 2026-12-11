export const PROFILE = {
  name: 'Alejandro Vargas',
  role: 'Software Developer',
  tagline: 'Building and deploying backend services, data pipelines, and AI apps to the cloud.',
  city: 'Los Angeles, CA',
  photo: '/profile.jpg',
  cover: '/cover.jpg',
  coverSmall: '/cover-small.jpg',
  email: 'avargasdev@gmail.com',
  github: 'https://github.com/Avarg116',
  linkedin: 'https://www.linkedin.com/in/alejandro-vargas-dev',
  resume: '/Alejandro_Vargas_Resume.pdf',
}

export const BIO = [
  "Hi, I’m Alejandro, a software developer based in Los Angeles with a B.S. in Computer Science from the University of California, Riverside.",
  "I focus on backend development, data, and the cloud. I enjoy building well-tested backend services and end-to-end data pipelines, containerizing them with Docker, and deploying them to AWS. I’m also interested in bringing AI into production software, from serving machine learning models through APIs to building RAG systems and AI agents.",
  "I’m also a native Spanish speaker, always happy to work across languages.",
]

export const EDUCATION = {
  degree: 'B.S. in Computer Science',
  schoolFull: 'University of California, Riverside',
  year: '2024',
}

export const SKILL_GROUPS = [
  { label: 'Languages', skills: ['Python', 'SQL', 'JavaScript', 'C++', 'HTML/CSS'] },
  { label: 'Frameworks & APIs', skills: ['FastAPI', 'RESTful APIs', 'React', 'Node.js', 'Express.js'] },
  { label: 'Databases', skills: ['PostgreSQL (pgvector)', 'Redis', 'MongoDB'] },
  { label: 'Data & ML', skills: ['Airflow', 'dbt', 'pandas', 'NumPy', 'scikit-learn'] },
  { label: 'AI & LLMs', skills: ['RAG', 'AI Agents', 'Claude API', 'OpenAI API'] },
  { label: 'Cloud & DevOps', skills: ['AWS (EC2, ECR, S3, IAM)', 'Docker', 'CI/CD (GitHub Actions)'] },
  { label: 'Developer Tools', skills: ['Git & GitHub', 'Linux', 'Bash', 'pytest'] },
]

export const PROJECTS = [
  {
    title: 'NYC Congestion Pricing Data Pipeline',
    description: 'An Airflow ELT pipeline that loads 90.5M NYC Uber trips into S3 and a PostgreSQL warehouse, then models them with dbt to see what changed after NYC congestion pricing started.',
    stack: ['Airflow', 'dbt', 'PostgreSQL', 'AWS (S3)'],
    repo: 'https://github.com/Avarg116/nyc-congestion-pricing-data-pipeline',
    image: '/nyc-airflow-graph-light.webp',
    imageDark: '/nyc-airflow-graph-dark.webp',
    imageAlt: 'Airflow graph of the rideledger_monthly DAG: check file, download Parquet, upload to S3, load to Postgres, dbt',
  },
  {
    title: 'RAG Study Tool',
    description: 'A RAG from scratch study tool where you upload PDFs and ask questions about them. Answers only come from your documents and cite the page they came from.',
    stack: ['FastAPI', 'pgvector', 'Claude API', 'AWS (EC2)'],
    repo: 'https://github.com/Avarg116/rag-study-tool',
    image: '/rag-study-tool-light.webp',
    imageDark: '/rag-study-tool-dark.webp',
    imageAlt: 'RAG Study Tool answering a question about photosynthesis, with sources cited by page',
  },
  {
    title: 'Fraud Detection API',
    description: 'A FastAPI service that scores credit card transactions and flags likely fraud.',
    stack: ['FastAPI', 'scikit-learn', 'AWS (EC2, ECR, S3)'],
    repo: 'https://github.com/Avarg116/fraud-detection-api',
    image: '/fraud-detection-api-diagram-light.webp',
    imageDark: '/fraud-detection-api-diagram-dark.webp',
    imageAlt: 'Diagram: a client posts to FastAPI, which validates with a Pydantic schema, scores with a logistic regression model, saves the decision to PostgreSQL, and returns APPROVE or FLAG',
  },
  {
    title: 'UCLA Bus Reliability Tracker',
    description: 'A Python service that collects live bus data near UCLA to measure how late buses run and how accurate arrival predictions are.',
    stack: ['FastAPI', 'PostgreSQL', 'AWS (EC2)'],
    repo: 'https://github.com/Avarg116/UCLA-Bus-Reliability-Tracker',
  },
]
