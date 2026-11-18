/**
 * Single source of truth for every word on this site.
 *
 * Drawn from the master resume (SOFTWARE ENGINEER — BACKEND, Nov 2026) and
 * cross-checked against the live repos at github.com/Adhrit-Verma. Where a
 * repo and the resume disagree, the repo wins — it is the artifact a reader
 * can actually go and verify.
 *
 * Positioning: backend ownership is the spine, GenAI is the specialism. The
 * site and the resume must tell a recruiter the same story.
 *
 * Projects live in projects.ts.
 */
export const LINKEDIN = "https://www.linkedin.com/in/adhrit-verma/";
export const GITHUB = "https://github.com/Adhrit-Verma";

export const identity = {
  name: "Adhrit Verma",
  handle: "A.VERMA",
  role: "Backend Engineer",
  specialism: "GenAI Systems",
  tagline: "Python · FastAPI · PostgreSQL · LLM systems",
  stack: ["FastAPI", "PostgreSQL", "LangGraph", "MCP"],
  location: "Patna, India",
  openTo: "Bengaluru or remote",
  email: "adhrit007@gmail.com",
  phone: "+91 90971 48424",
  employer: "Newru Technologies",
  since: "SEP 2023",
};

/**
 * The spine of the site: these systems run unsupervised. Every line here is a
 * thing that happens with nobody watching, and every one traces to a repo.
 */
export const thesis =
  "Aviatrack enforces DGCA duty rules at 3am. Jimmy's whole product is the gate that decides not to interrupt you. TableFox refuses the query it shouldn't answer. Contrast re-tests its own fixes in a fresh browser before it dares call them fixed. Unattended is the hard part, and it is the part I design for.";

/** The three lines a recruiter should take away in the first ten seconds. */
export const proof = [
  { k: "Aviatrack", v: "Airline crew ops, sole contact — in client testing" },
  { k: "TableFox", v: "80 ms median on a 71-table, 25M-row database" },
  { k: "Jimmy", v: "Ships as a signed installer, updates itself" },
];

/** Title-block figures. Every number traces to a resume line or a live repo. */
export const stats = [
  {
    label: "Years in production",
    value: 3,
    prefix: "",
    suffix: "",
    note: "Sole in-house developer since Sep 2023",
  },
  {
    label: "Systems owned end to end",
    value: 7,
    prefix: "",
    suffix: "",
    note: "2 client platforms · 5 shipped projects",
  },
  {
    label: "Tests across those systems",
    value: 337,
    prefix: "",
    suffix: "",
    note: "175 + 72 + 67 + 23, all passing",
  },
  {
    label: "Schema retrieval accuracy",
    value: 97,
    prefix: "",
    suffix: "%",
    note: "TableFox: needed tables in the top 6, 71-table / 25M-row DB",
  },
];

export const summary =
  "Backend-focused software engineer with 3 years at Newru Technologies as the only in-house developer, owning products from design to deployment: REST APIs, database schemas, RBAC, GitLab CI/CD and VPS hosting. Built an airline crew-operations platform now in client testing, and the company's HR platform. Outside that, builds systems that run unattended — a read-only PostgreSQL MCP server, a local-first Windows assistant that ships as a signed installer and updates itself, and a multi-agent contract-review API.";

export const profileTraits = [
  { k: "Discipline", v: "Backend — APIs, schemas, delivery" },
  { k: "Specialism", v: "LLM systems · retrieval · MCP" },
  { k: "Field posture", v: "Sole technical contact, 2+ yrs" },
  { k: "Domain", v: "Airline ops · HR · compliance" },
  { k: "Mode of operation", v: "Owns systems end to end" },
];

export const skillModules = [
  {
    id: "LANG",
    title: "Languages",
    items: ["Python", "JavaScript (ES6+)", "TypeScript", "SQL", "Kotlin"],
  },
  {
    id: "BACK",
    title: "Backend",
    items: [
      "FastAPI",
      "Flask",
      "Pydantic",
      "Node.js",
      "Express.js",
      "REST API design",
      "OAuth",
      "RBAC",
      "Audit logging",
    ],
  },
  {
    id: "DATA",
    title: "Databases",
    items: [
      "PostgreSQL (schema design, query optimization)",
      "SQLite (FTS5)",
      "MongoDB",
      "Redis",
      "FAISS",
    ],
  },
  {
    id: "INFRA",
    title: "DevOps & Cloud",
    items: [
      "Docker",
      "Git",
      "GitLab CI/CD",
      "Linux/VPS deployment",
      "pytest",
      "AWS (Lambda, S3, DynamoDB)",
      "Cloudflare Workers",
    ],
  },
  {
    id: "GENAI",
    title: "GenAI",
    items: [
      "LLM APIs (Claude, Gemini, NVIDIA)",
      "RAG",
      "Embeddings",
      "Hybrid search",
      "LangGraph",
      "MCP",
      "Ollama",
    ],
  },
  {
    id: "FRNT",
    title: "Frontend & Mobile",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Jetpack Compose"],
  },
  {
    id: "LEARN",
    title: "Familiar / learning",
    items: ["Apache Kafka", "RabbitMQ"],
  },
];

export const experience = [
  {
    org: "Newru Technologies Pvt. Ltd.",
    role: "Software Engineer (sole developer)",
    period: "Sep 2023 – Present",
    location: "Bengaluru, India",
    stack: ["Python", "Node.js", "React.js", "SQL", "GitLab CI/CD"],
    missions: [
      {
        code: "AVTK",
        name: "Aviatrack",
        subtitle: "Airline Crew & Operations Platform — aviation client",
        log: [
          "Built flight planning, PIC/SIC crew assignment, multi-leg execution, and crew qualification and document-expiry checks.",
          "Turned DGCA rules into numeric checks, with the flight-duty-period logic co-built with the client, cutting manual review errors by over 30%.",
          "Own the database, access control, CI/CD and VPS deployment as the client's sole technical point of contact.",
          "Now in client testing.",
        ],
      },
      {
        code: "HRMW",
        name: "HRM Platform",
        subtitle: "HR & Employee Management",
        log: [
          "Built the company's HRM end to end: employee records, attendance, leave, salary/CTC, appraisals and payslips.",
          "Designed RBAC for HR, employee and approver roles, with audit logs, 2FA-ready sessions and approval workflows.",
          "Reengineered PostgreSQL schemas, indexes and queries to cut response times and eliminate recurring data-integrity defects.",
        ],
      },
      {
        code: "AUTO",
        name: "Automation & Team",
        subtitle: "Internal tooling and interns",
        log: [
          "Built and maintain a PowerPoint automation script for a US-based stakeholder, cutting an estimated 70% of manual slide editing.",
          "Direct rotating college interns building automation scripts and internal portals.",
        ],
      },
    ],
  },
];

export const credentials = [
  {
    kind: "Education",
    title: "Master of Computer Applications (MCA)",
    detail: "Expected 2028",
    org: "Sikkim Manipal University — Online",
    place: "",
    period: "2026 – 2028",
  },
  {
    kind: "Education",
    title: "Bachelor of Computer Applications (BCA)",
    detail: "CGPA 8.11",
    org: "International School of Management, Aryabhatta Knowledge University",
    place: "Patna, India",
    period: "2020 – 2023",
  },
  {
    kind: "Certification",
    title: "Machine Learning & Data Science",
    detail: "Certificate course",
    org: "IIT Guwahati",
    place: "",
    period: "Jan 2025 – Oct 2025",
  },
];

export const endpoints = [
  { label: "Email", value: identity.email, href: "mailto:" + identity.email, proto: "SMTP" },
  { label: "Phone", value: identity.phone, href: "tel:+919097148424", proto: "VOICE" },
  { label: "LinkedIn", value: "/in/adhrit-verma", href: LINKEDIN, proto: "HTTPS" },
  { label: "GitHub", value: "@Adhrit-Verma", href: GITHUB, proto: "HTTPS" },
];

/** The record page's sections — the rail in Nav.tsx jumps between these. */
export const chapters = [
  { id: "profile", index: "01", label: "Profile" },
  { id: "access", index: "02", label: "Toolkit" },
  { id: "caselog", index: "03", label: "Experience" },
  { id: "creds", index: "04", label: "Credentials" },
];
