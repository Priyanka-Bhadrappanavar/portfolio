// All portfolio data in one place for easy maintenance

export const personalInfo = {
  name: "Priyanka Bhadrappanavar",
  tagline: "Software Engineer & MS Information Systems",
  location: "Boston, MA",
  email: "bhadrappanavar.p@northeastern.edu",
  linkedin: "https://linkedin.com/in/priyanka-bhadrappanavar",
  github: "https://github.com/Priyanka-Bhadrappanavar",
  status: "STEM OPT Eligible (3-year authorization)",
  fun: "Duolingo 200+ day Spanish streak 🇪🇸",
  subtitle:
    "3+ years at L&T Technology Services · Full-Stack · iOS · AI/ML · Cloud-Native",
  aboutMe: [
    "I'm a Software Engineer with 3+ years of industry experience and a Master's in Information Systems from Northeastern University (GPA 3.7, May 2026). At L&T Technology Services, I worked on Android AOSP firmware, multilingual accessibility features, and enterprise-grade CI/CD pipelines — shipping across 7 product lines and 17 device variants.",
    "My passion lies at the intersection of full-stack engineering, iOS development, and AI/ML. I love building things that are fast, intelligent, and accessible — from RAG-powered AI tools using LangChain & Claude API to cloud-native microservices on AWS, native iOS apps with SwiftUI, and full-stack MERN marketplaces.",
    "Outside of code, I'm on a 200+ day Duolingo Spanish streak 🇪🇸, love exploring Boston, and am actively seeking new grad SWE roles where I can contribute across the full stack or specialize in iOS / AI. STEM OPT eligible for 3 years.",
  ],
};

export const education = [
  {
    school: "Northeastern University",
    location: "Boston, MA",
    degree: "Master of Science in Information Systems",
    period: "Expected May 2026",
    gpa: "3.7 / 4.0",
    courses: [
      "Web Design & User Experience",
      "Network Structure & Cloud Computing",
      "Web Development Tools & Methods",
      "Data Management and Database",
      "Program Structure and Algorithms",
      "Prompt Engineering for Generative AI",
      "AI, Smartphones-Based Web Development",
    ],
  },
  {
    school: "KLE Technological University",
    location: "Hubballi, India",
    degree: "Bachelor of Engineering in Computer Science",
    period: "June 2021",
    gpa: "",
    courses: [],
  },
];

export const experience = [
  {
    company: "L&T Technology Services",
    role: "Software Engineer",
    location: "Bengaluru, India",
    period: "June 2021 – June 2024",
    logo: "🏢",
    highlights: [
      "Developed and implemented a multilingual keyboard feature for video conferencing devices by integrating APKs and dynamically displaying supported keyboard layouts based on language selection, improving accessibility for a global audience",
      "Managed DevOps CI/CD Pipelines (Git, Jenkins, Docker, Repo, Linux) to automate build execution and oversee daily build test strategy, inventory, and test report verification",
      "Integrated Critical Security Patches (Google & Qualcomm) for Android 11 Enterprise devices (SDM660 chipset), focusing on security, bug fixes, and performance optimization across 7 product lines and 17 variants",
      "Drove Software Quality & Discipline across the full SDLC by implementing Test-Driven Development with JUnit, utilizing static code analysis (Sonarqube), resulting in 40%+ improvement in test code coverage",
      "Led Certification & Quality Assurance efforts, managing Google Compliance Test Suites (XTS/ATS, CTS, GTS, STS), validating hardware and software compatibility for GMS Certification",
    ],
    tags: ["Android AOSP", "Java", "Jenkins", "Docker", "CI/CD", "Qualcomm", "TDD", "Git"],
  },
];

export const projects = [
  {
    name: "IKAP – AI IT Helpdesk",
    shortName: "IKAP",
    description:
      "RAG-based intelligent IT helpdesk using LangChain and Claude API. Implements prompt engineering patterns to provide contextual, knowledge-aware responses for enterprise IT support workflows.",
    tags: ["LangChain", "Claude API", "RAG", "Python", "Prompt Engineering", "Vector DB"],
    category: "AI/ML",
    github: "https://github.com/Priyanka-Bhadrappanavar/",
    color: "#8b5cf6",
    icon: "🤖",
    highlights: ["RAG architecture", "Claude API integration", "Enterprise-ready prompting"],
  },
  {
    name: "Cloud-Native Health Check API",
    shortName: "HealthCheck API",
    description:
      "Production-grade microservices backend for critical health monitoring with PostgreSQL + Sequelize ORM, fully provisioned on AWS with Terraform. CI/CD via GitHub Actions cut deployment time by 50%.",
    tags: ["Node.js", "Express", "AWS", "Terraform", "PostgreSQL", "Docker", "GitHub Actions"],
    category: "Backend",
    github: "https://github.com/Priyanka-Bhadrappanavar/webapp",
    color: "#06b6d4",
    icon: "☁️",
    highlights: ["AWS (EC2, RDS, S3, VPC, LB)", "Terraform IaC", "-50% deployment time"],
  },
  {
    name: "HustleHub – Freelance Marketplace",
    shortName: "HustleHub",
    description:
      "Full-stack MERN marketplace with React/TypeScript frontend, RESTful Node.js backend, flexible MongoDB schemas, JWT auth, role-based access control, and Stripe payment integration. PWA capable.",
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Stripe", "JWT", "Vite", "Material-UI"],
    category: "Full Stack",
    github: "https://github.com/Priyanka-Bhadrappanavar/HustleHub",
    color: "#10b981",
    icon: "🛍️",
    highlights: ["Stripe payments", "MERN + TypeScript", "Domain-Driven Design"],
  },
  {
    name: "StudySnap – iOS Learning App",
    shortName: "StudySnap",
    description:
      "iOS app leveraging SwiftUI, MVVM architecture, and Apple's Vision Framework to scan handwritten notes or printed text, then generate intelligent summaries via GPT-4 API for smarter studying.",
    tags: ["SwiftUI", "MVVM", "Vision Framework", "GPT-4 API", "CoreData", "iOS"],
    category: "iOS",
    github: "https://github.com/Priyanka-Bhadrappanavar/",
    color: "#f59e0b",
    icon: "📱",
    highlights: ["Vision OCR", "GPT-4 summaries", "SwiftUI MVVM"],
  },
  {
    name: "Hospital Management System",
    shortName: "Hospital HMS",
    description:
      "Comprehensive database-driven hospital management system with optimized T-SQL stored procedures, complex multi-join queries, and Tableau dashboards for operational insights.",
    tags: ["SQL Server", "T-SQL", "Tableau", "Database Design", "Stored Procedures"],
    category: "Data",
    github: "https://github.com/Priyanka-Bhadrappanavar/Hospital-Management-System",
    color: "#ef4444",
    icon: "🏥",
    highlights: ["T-SQL optimization", "Tableau dashboards", "Complex schemas"],
  },
  {
    name: "NetGuard – Network Security Tool",
    shortName: "NetGuard",
    description:
      "Java-based network security tool implementing custom data structures for efficient packet inspection and rule-based traffic filtering. Focus on algorithmic performance and low-latency processing.",
    tags: ["Java", "Data Structures", "Algorithms", "Network Security", "OOP"],
    category: "Systems",
    github: "https://github.com/Priyanka-Bhadrappanavar/NetGuard",
    color: "#f97316",
    icon: "🔒",
    highlights: ["Custom data structures", "Packet inspection", "Rule engine"],
  },
  {
    name: "NEU Course Compass",
    shortName: "Course Compass",
    description:
      "Full-stack Spring Boot course review platform with RESTful backend (Spring MVC, Hibernate, DAO pattern) for 3 entity relationships, multi-criteria search, and annotation-based configuration.",
    tags: ["Spring MVC", "Hibernate", "Java", "Spring Boot", "JSP", "JSTL", "MySQL"],
    category: "Full Stack",
    github: "https://github.com/Priyanka-Bhadrappanavar/Neu-Course-Compass",
    color: "#06b6d4",
    icon: "🎓",
    highlights: ["Hibernate ORM", "Admin approval workflow", "Spring Boot best practices"],
  },
  {
    name: "iOS Restaurant Management",
    shortName: "Restaurant App",
    description:
      "Native iOS restaurant management app with CoreData persistence, UIKit/Storyboard UI, Auto Layout for full responsiveness, and seamless CRUD operations for menu, items, and orders.",
    tags: ["iOS", "CoreData", "UIKit", "Storyboard", "Auto Layout", "Swift"],
    category: "iOS",
    github: "https://github.com/Priyanka-Bhadrappanavar/",
    color: "#8b5cf6",
    icon: "🍽️",
    highlights: ["CoreData persistence", "UIKit native UI", "Auto Layout responsive"],
  },
];

export const skillCategories = [
  {
    name: "Full Stack / SDE",
    icon: "💻",
    color: "#06b6d4",
    description: "Building scalable web applications end-to-end",
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Node.js / Express", level: 90 },
      { name: "Java / Spring Boot", level: 80 },
      { name: "Python", level: 78 },
      { name: "PostgreSQL / MongoDB", level: 85 },
      { name: "REST APIs", level: 92 },
      { name: "Docker / Kubernetes", level: 75 },
    ],
    tags: ["React", "TypeScript", "Node.js", "Java", "Spring Boot", "Python", "PostgreSQL", "MongoDB", "MySQL", "SQL Server", "Vite", "Tailwind CSS"],
  },
  {
    name: "iOS Development",
    icon: "📱",
    color: "#f59e0b",
    description: "Crafting native iOS experiences",
    skills: [
      { name: "SwiftUI", level: 85 },
      { name: "UIKit", level: 80 },
      { name: "MVVM Architecture", level: 85 },
      { name: "CoreData", level: 78 },
      { name: "Vision Framework", level: 72 },
      { name: "Auto Layout", level: 80 },
      { name: "Storyboard", level: 75 },
      { name: "GPT-4 API Integration", level: 78 },
    ],
    tags: ["SwiftUI", "UIKit", "MVVM", "CoreData", "Vision Framework", "Storyboard", "Auto Layout", "Swift"],
  },
  {
    name: "AI / ML",
    icon: "🤖",
    color: "#8b5cf6",
    description: "Building intelligent, LLM-powered systems",
    skills: [
      { name: "LangChain", level: 82 },
      { name: "RAG Architectures", level: 80 },
      { name: "Prompt Engineering", level: 85 },
      { name: "OpenAI / Claude API", level: 85 },
      { name: "Vector Databases", level: 75 },
      { name: "NLP Foundations", level: 72 },
      { name: "Python (ML)", level: 78 },
      { name: "Apache Spark", level: 65 },
    ],
    tags: ["LangChain", "RAG", "Claude API", "OpenAI API", "Prompt Engineering", "Pinecone", "ChromaDB", "Apache Spark", "Kafka", "Airflow"],
  },
  {
    name: "Cloud & DevOps",
    icon: "☁️",
    color: "#10b981",
    description: "Automating infra and deployment pipelines",
    skills: [
      { name: "AWS (EC2, RDS, S3, LB)", level: 82 },
      { name: "Terraform", level: 78 },
      { name: "Docker", level: 85 },
      { name: "CI/CD (Jenkins, GH Actions)", level: 85 },
      { name: "Kubernetes", level: 70 },
      { name: "Linux", level: 80 },
      { name: "Git", level: 92 },
      { name: "GitHub Copilot / AI tools", level: 88 },
    ],
    tags: ["AWS", "Terraform", "Docker", "Jenkins", "GitHub Actions", "Kubernetes", "Linux", "Git"],
  },
];

export const allTechTags = [
  "React", "TypeScript", "Node.js", "Java", "Spring Boot", "Python",
  "PostgreSQL", "MongoDB", "AWS", "Docker", "Terraform", "SwiftUI",
  "LangChain", "RAG", "OpenAI API", "Claude API", "Kafka", "Kubernetes",
];

export const certifications = [
  { name: "iOS Development (INFO 6350)", org: "Northeastern University", icon: "📱" },
  { name: "Prompt Engineering & LLM Applications (INFO 7375)", org: "Northeastern University", icon: "🤖" },
  { name: "Algorithms & Data Structures (INFO 6205)", org: "Northeastern University", icon: "🧮" },
  { name: "NLP & LLM Foundations", org: "Northeastern University", icon: "🧠" },
];
