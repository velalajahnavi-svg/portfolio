export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: "code" | "barChart" | "globe" | "wrench";
  accent: "cyan" | "purple" | "blue" | "emerald";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  status: "completed" | "academic" | "placeholder";
  statusLabel: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: "completed" | "ongoing";
  focus: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const PERSONAL_INFO = {
  name: "Jahnavi Velala",
  initials: "JV",
  role: "Aspiring Data Analyst | Python Developer",
  tagline:
    "I am a Computer Science graduate passionate about data analytics, Python programming, and solving real-world problems through technology. I enjoy learning new technologies and building practical projects.",
  degree: "B.Tech in Computer Science and Engineering",
  college: "Satya Institute of Technology and Management",
  duration: "2022 – 2026",
  graduationYear: "2026",
  cgpa: "7.30 / 10",
  status: "Fresher",
  location: "India",
  email: "velalajahnavi@gmail.com",
  phone: "9502560643",
  linkedinUrl: "https://www.linkedin.com/in/velala-jahnavi",
  linkedinDisplay: "linkedin.com/in/velala-jahnavi",
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com",
  githubConfigured: Boolean(process.env.NEXT_PUBLIC_GITHUB_URL),
  resumePath: "/resume/Jahnavi_Velala_Resume.pdf",
  profileImage: "/images/profile-placeholder.svg",
};

export const ABOUT_HIGHLIGHTS = {
  intro:
    "I am a Computer Science and Engineering graduate (Class of 2026) from Satya Institute of Technology and Management with a strong foundation in Python, MySQL, Excel, Pandas, NumPy, and Machine Learning.",
  body:
    "Driven by curiosity and structured problem-solving, I enjoy cleaning raw datasets, uncovering hidden patterns, and building predictive pipelines and data-driven applications. Through my academic projects and internships in Artificial Intelligence and Web Technologies, I have gained hands-on experience spanning full-stack healthcare platforms, machine learning classification models, and responsive front-end interfaces.",
  goal:
    "As an entry-level Data Analyst and Python Developer, I am eager to contribute analytical rigor, continuous learning, and dependable execution to a collaborative engineering or analytics team.",
  pillars: [
    {
      title: "Data Analytics & ML",
      description:
        "Experienced in data preprocessing, feature engineering, exploratory analysis, and predictive modeling using Python, Pandas, NumPy, and Scikit-learn.",
    },
    {
      title: "Database & Querying",
      description:
        "Solid grounding in relational data modeling, SQL querying, and database workflows with MySQL and MySQL Workbench.",
    },
    {
      title: "Software & Web Foundations",
      description:
        "Hands-on exposure to modern web development across HTML, CSS, JavaScript, React.js, and full-stack Next.js collaboration.",
    },
    {
      title: "Continuous Growth",
      description:
        "Committed to sharpening skills in Power BI, SQL analytics, and applied Machine Learning through real-world projects.",
    },
  ],
  softSkills: [
    "Active Listening",
    "Adaptability",
    "Time Management",
    "Problem Solving",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages for scripting, querying & logic",
    icon: "code",
    accent: "cyan",
    skills: ["Python", "SQL", "JavaScript"],
  },
  {
    id: "data-analytics",
    title: "Data Analytics & AI/ML",
    subtitle: "Turning raw datasets into predictive insights",
    icon: "barChart",
    accent: "purple",
    skills: [
      "MySQL",
      "Power BI",
      "Data Cleaning",
      "Data Analysis",
      "Pandas & NumPy",
      "Scikit-learn",
      "Machine Learning",
      "TensorFlow (CNN)",
      "MS Excel",
    ],
  },
  {
    id: "web-technologies",
    title: "Web Technologies",
    subtitle: "Building structured, responsive interfaces",
    icon: "globe",
    accent: "blue",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    id: "tools",
    title: "Tools & Productivity",
    subtitle: "Development, notebook & reporting environments",
    icon: "wrench",
    accent: "emerald",
    skills: [
      "VS Code",
      "MySQL Workbench",
      "Google Colab",
      "MS Office",
      "MS PowerPoint",
    ],
  },
];

export const INTERNSHIPS: ExperienceItem[] = [
  {
    id: "skilldrize-ai",
    role: "Artificial Intelligence Intern",
    organization: "SkillDrize",
    type: "Internship",
    highlights: [
      "Developed a CNN-based Traffic Sign Detection model to classify 58 traffic sign categories using Python and TensorFlow.",
      "Applied image preprocessing and data augmentation techniques to prepare training data.",
      "Experimented with CNN, ResNet, EfficientNet, and GoogleNet architectures to improve classification performance.",
    ],
    tags: [
      "Python",
      "TensorFlow",
      "CNN",
      "ResNet",
      "EfficientNet",
      "GoogleNet",
      "Image Preprocessing",
    ],
  },
  {
    id: "vn-tech-web",
    role: "Web Technologies Intern",
    organization: "VN Tech Institute",
    type: "Internship",
    highlights: [
      "Gained practical knowledge of HTML, CSS, and JavaScript through hands-on web development tasks.",
      "Worked on responsive web pages and developed a clear understanding of website structure and front-end design.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design", "Front-End"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "life-ehealth",
    title: "L.I.F.E – Linked Integrated Framework for E-Health",
    category: "Full-Stack Healthcare Platform",
    summary:
      "A centralized healthcare platform designed to connect patients, doctors, laboratories, and government authorities through secure access to unified patient information.",
    highlights: [
      "Connected 4 healthcare stakeholders with secure role-based dashboards and JWT authentication.",
      "Implemented data validation, encryption, notifications, and real-time analytics for secure healthcare data management.",
      "Designed a scalable workflow to reduce data fragmentation and improve care coordination and transparency.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "JWT",
    ],
    githubUrl: "https://github.com/abhinash000/LIFE",
    status: "completed",
    statusLabel: "Featured Project",
  },
  {
    id: "employment-burnout",
    title: "Employment Burnout Prediction",
    category: "Machine Learning & Data Analytics",
    summary:
      "A machine learning model built with Python to predict employee burnout risk by transforming raw workplace indicators into an evaluated prediction pipeline.",
    highlights: [
      "Performed end-to-end data preprocessing, handling missing values and feature scaling.",
      "Engineered domain-relevant features and evaluated classification models for prediction reliability.",
      "Built a structured ML pipeline using Pandas, NumPy, and Scikit-learn.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Feature Engineering",
      "Machine Learning",
    ],
    status: "academic",
    statusLabel: "Academic ML Project",
  },
  {
    id: "python-sql-analysis",
    title: "Data Analysis Project (Python & SQL)",
    category: "Exploratory Data Analysis · Placeholder",
    summary:
      "Dedicated portfolio showcase slot for an end-to-end exploratory data analysis case study combining relational SQL queries with Python data cleaning and statistical storytelling.",
    highlights: [
      "Planned workflow: SQL extraction & aggregation paired with Pandas data cleaning.",
      "Focused on identifying trends, anomalies, and actionable business insights.",
    ],
    technologies: [
      "Python",
      "SQL",
      "MySQL",
      "Pandas",
      "Data Cleaning",
      "Data Analysis",
    ],
    status: "placeholder",
    statusLabel: "In Progress · Case Study Slot",
  },
  {
    id: "power-bi-dashboard",
    title: "Interactive Power BI Dashboard",
    category: "Business Intelligence · Placeholder",
    summary:
      "Dedicated portfolio showcase slot for an interactive Power BI reporting suite designed to turn cleaned tabular datasets into executive KPIs and drill-down visuals.",
    highlights: [
      "Planned workflow: relational data modeling, DAX measures, and interactive slicers.",
      "Focused on clear visual hierarchy for stakeholder decision-making.",
    ],
    technologies: [
      "Power BI",
      "MySQL",
      "MS Excel",
      "Data Modeling",
      "KPI Reporting",
    ],
    status: "placeholder",
    statusLabel: "In Progress · Dashboard Slot",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-soft-nexis",
    title: "Data Analysis Using Python",
    issuer: "Soft Nexis Technology",
    status: "completed",
    focus: "Python data manipulation, analysis workflows, and insight generation",
  },
  {
    id: "cert-vn-tech",
    title: "Web Technologies",
    issuer: "VN Tech Institute",
    status: "completed",
    focus: "HTML, CSS, JavaScript fundamentals and responsive page design",
  },
  {
    id: "cert-skilldrize",
    title: "Python Internship",
    issuer: "SkillDrize",
    status: "completed",
    focus: "Applied Python programming and AI/ML model development",
  },
  {
    id: "cert-apssdc",
    title: "Android App Development",
    issuer: "APSSDC",
    status: "completed",
    focus: "Mobile application development fundamentals",
  },
  {
    id: "learn-data-science",
    title: "Data Science with Python",
    issuer: "Ongoing Self-Paced Learning",
    status: "ongoing",
    focus: "Statistical analysis, feature engineering, and ML evaluation",
  },
  {
    id: "learn-python",
    title: "Python Programming",
    issuer: "Ongoing Practice",
    status: "ongoing",
    focus: "Clean modular scripting, data structures, and problem solving",
  },
  {
    id: "learn-sql",
    title: "SQL & Relational Analytics",
    issuer: "Ongoing Practice",
    status: "ongoing",
    focus: "Joins, aggregations, subqueries, and MySQL Workbench querying",
  },
  {
    id: "learn-power-bi",
    title: "Power BI",
    issuer: "Ongoing Learning",
    status: "ongoing",
    focus: "Data modeling, interactive dashboards, and executive reporting",
  },
];
