export const experience = [
  {
    id: 0,
    company: "SMC Technology Services (County of San Mateo)",
    position: "GIS Analyst Intern (Fellow II)",
    location: "Redwood City, CA",
    startDate: "Mar 2026",
    endDate: "Present",
    description: [
      "Led quality review of the County's newest aerial imagery, tagging 50+ locations with critical flaws and verifying several on site.",
      "Lead the move of 5+ departments off a retiring property information platform. Recommended a custom application when workarounds in ArcGIS Experience Builder outgrew the benefits, built it to preserve the workflows staff rely on, and currently collecting and prioritizing issues from their testing.",
      "Designed, built, and delivered an interactive mapping application for the San Mateo Local Agency Formation Commission (LAFCo). After positive feedback on the first release, the commission asked for an expanded version with custom query and filter tools.",
      "Proposed and built a 3D version of the County's campus map to improve legibility and overcome platform limitations; now in development, with a single search across buildings, departments, and services.",
      "Rebuilt a broken GIS data pipeline after a server update, configuring an Entra application with correctly scoped Graph permissions to load spreadsheet data into the server behind a mapping application."
    ],
    tech: ["Python", "ESRI ArcGIS", "Ollama", "ChromaDB", "BM25", "SQLite", "FastAPI", "OpenCV", "rasterio", "NumPy", "ArcGIS Experience Builder", "Microsoft Entra", "Microsoft Graph"],
    logo: "/images/sanmateo-logo.png"
  },
  {
    id: 5,
    company: "AJ Tutoring",
    position: "Academic & Test Prep Tutor",
    location: "Menlo Park, CA",
    startDate: "Nov 2025",
    endDate: "June 2026",
    description: [
      "Provided one-on-one tutoring services to high school and early-college students in academic computer science (Java, Python, intro algorithms), AP Computer Science exam preparation, and SAT test prep.",
      "Worked with 10+ students, all of whom improved their measured exam scores over the course of tutoring.",
      "Developed custom lesson plans based on each student's current level, target outcomes, and learning style."
    ],
    tech: ["Java", "Python", "Teaching"],
    logo: null
  },
  {
    id: 1,
    company: "UC Santa Cruz",
    position: "Teaching Assistant",
    location: "Santa Cruz, CA",
    startDate: "Sept 2023",
    endDate: "June 2024",
    description: [
      "Served as Teaching Assistant for undergraduate Computational Models across three quarters, assisting multiple professors with instruction covering DFAs, NFAs, Regular Expressions, Context-Free Grammars, Turing Machines, computability, and complexity.",
      "Wrote and delivered supplementary teaching material in weekly discussion sections, proctored and graded exams, led office hours, and provided one-on-one tutoring to over 250 students in person and online.",
      "Identified inefficiencies in the team's manual grading workflow and championed adoption of Gradescope across the teaching staff. Implementation required configuring class roles and permissions, creating and uploading exams, and manually transcribing rubrics. Reduced total grading time by approximately 50% and improved feedback turnaround while ensuring university deadlines were met consistently."
    ],
    tech: ["Gradescope", "Teaching"],
    logo: "/images/ucsc-logo.png"
  },
  {
    id: 2,
    company: "PayPal",
    position: "Software Engineer Intern",
    location: "San Jose, CA",
    startDate: "June 2022",
    endDate: "Sept 2022",
    description: [
      "Significantly expedited development cycles for the Credit User Experience team by redesigning React/Redux application used to test credit application flow, allowing testing from different builds and entry points before pushing code to production.",
      "Updated and centralized documentation on error-prone application processes by interviewing 10+ developers across 3 teams on their workflows in order to identify the most common and critical errors encountered during development.",
      "Enabled compliance testing through a suite of tools including sample user generation, login state control, and configurable entry data payloads, facilitating the detection of early compliance violations and preventing costly deployment delays.",
      "Was a member of the Inclusionist Design Team, a team of interns tasked with creating designs used to promote accommodating both employees and users with different needs."
    ],
    tech: ["React", "Redux", "JavaScript", "Node.js", "Figma"],
    logo: "/images/paypal-logo.png"
  },
  {
    id: 3,
    company: "VeMiDoc",
    position: "Product Engineer Intern",
    location: "Remote",
    startDate: "Feb 2020",
    endDate: "Sept 2020",
    description: [
      "Built a web-based analytics portal using the CodeIgniter PHP framework that empowered 20+ employees and clients with self-service database access, allowing non-technical executives to address client questions and perform ad-hoc analysis on application usage data without engineering involvement.",
      "Partnered with C-suite executives to define KPI requirements and delivered automated reporting tools with embedded data visualizations, accelerating fundraising activities by reducing the time required to generate investor-facing metrics by 60%.",
      "Redesigned and migrated the application's MySQL database schema to support expanded access-management functionality, implementing user tiers and proxy account structures to accommodate the needs of key stakeholders and expand the addressable client base. Conducted post-migration validation through statistical integrity checks."
    ],
    tech: ["CodeIgniter", "PHP", "MySQL", "Database Design", "Data Visualization"],
    logo: "/images/vemidoc-logo.png"
  },
  {
    id: 4,
    company: "San Mateo County Attorney's Office",
    position: "Information Technology Intern",
    location: "San Mateo, CA",
    startDate: "June 2019",
    endDate: "Aug 2019",
    description: [
      "Observed and analyzed daily use of office legal software in order to prepare the data and users for a software upgrade.",
      "Made suggestions to office administrators on how to utilize software features to their fullest extent and streamline the operations of each internal team based on the needs of the legal clients they support.",
      "Held one-on-one meetings with staff members to understand their existing issues with the software and provide ad-hoc fixes.",
      "Held trainings for new users to introduce them to the software and how it is used in the context of the office."
    ],
    tech: ["Desktop Support", "End-User Tutorials", "Technical Writing", "Detailed Error Logging"],
    logo: "/images/sanmateo-logo.png"
  }
];
