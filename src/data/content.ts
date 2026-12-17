// Everything you are likely to edit lives in this file.

const GH = "https://github.com/mohsinbehzad";

export const profile = {
  name: "Mohsin Behzad",
  role: "Software Engineer",
  location: "Islamabad, Pakistan",
  summary:
    "I turn ideas into full-stack products, and I build AI workflows that critique their own output.",
  email: "mohsinbehzad14@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohsin-behzad-28448126a",
  github: GH,
  // Lives in /public. Keep this copy free of your phone number and street address.
  // Set it to "" to hide the download button.
  cv: "/Mohsin-Behzad-CV.pdf",
};

export type Project = {
  id: string;
  name: string;
  line: string;
  body: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
  // Add a screenshot to /public and set e.g. { src: "/novique.png", alt: "...", width: 1600, height: 1000 }
  image?: { src: string; alt: string; width: number; height: number };
};

export const projects: Record<
  "novique" | "autimate" | "quickchat" | "medbook" | "connectgraph" | "clinic",
  Project
> = {
  novique: {
    id: "novique",
    name: "NOVIQUE",
    line: "One brand profile in, a whole brand identity out.",
    body: "My final year project. It generates logos, stationery, flyers, brochures and landing pages that people can edit and deploy. A 13-node LangGraph workflow critiques its own drafts, retries the weak ones and waits for human approval. Hybrid retrieval with pgvector and BM25 keeps every prompt on brand.",
    stack: ["Next.js", "TypeScript", "LangGraph", "LangChain", "Gemini", "Groq", "FLUX.1", "pgvector", "Prisma", "Stripe"],
    href: "https://novique-fyp.vercel.app",
    linkLabel: "Open NOVIQUE",
  },
  autimate: {
    id: "autimate",
    name: "AutiMate",
    line: "Helping autistic children communicate and learn, even offline.",
    body: "An offline-first Flutter app built for the Alibaba Cloud AI Hackathon Pakistan 2026. It won the $1,000 Special Award in the Women Empowerment category.",
    stack: ["Flutter", "Dart"],
  },
  quickchat: {
    id: "quickchat",
    name: "QuickChat",
    line: "Real-time chat where every company gets its own walls.",
    body: "One server, many tenants. Every query filters by tenant, every socket room carries the tenant's name, and messages pass through Kafka before they are saved to PostgreSQL. One Docker Compose command starts the whole system.",
    stack: ["Next.js", "Express", "Socket.IO", "Kafka", "Redis", "PostgreSQL", "Docker"],
    href: `${GH}/quick-chat-multitenancy`,
    linkLabel: "Read the code",
  },
  medbook: {
    id: "medbook",
    name: "MedBook PK",
    line: "Describe what hurts, in your own language.",
    body: "Doctor booking for Pakistan. The AI assistant understands English, Urdu and Roman Urdu, takes voice input, and suggests doctors from the right specialty.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Groq", "n8n"],
    href: `${GH}/MedBook-PK`,
    linkLabel: "Read the code",
  },
  connectgraph: {
    id: "connectgraph",
    name: "ConnectGraph",
    line: "A social network on data structures I wrote by hand.",
    body: "Hash table, trie, AVL tree, heap, LRU cache and union-find, all in C++17. It suggests friends, finds the shortest chain between two people, and benchmarks every main operation against a simple version. The graph at the top of this page uses the same search.",
    stack: ["C++17", "JavaScript"],
    href: `${GH}/DSA-ConnectGraph`,
    linkLabel: "Read the code",
  },
  clinic: {
    id: "clinic",
    name: "Clinic Management System",
    line: "Patients, doctors and records in one place.",
    body: "Built during my internship at Stella Technologies. Admins, doctors and receptionists each get their own level of access, and unit tests cover rules such as preventing double bookings.",
    stack: ["Spring Boot", "Angular", "MongoDB", "JUnit", "Docker"],
    href: `${GH}/clinic-management-system-stella-technologies`,
    linkLabel: "Read the code",
  },
};

export const experience = [
  { role: "Development Intern", org: "Stella Technologies", dates: "Jul 2026 – Sep 2026", did: "Built web interfaces in Angular and REST APIs in Spring Boot, including a clinic management system." },
  { role: "AI Automation Intern", org: "Paramount Intelligence", dates: "Jan 2026 – Apr 2026", did: "Scraped large structured datasets for clients in the USA and UK with Python and ParseHub, and automated their data workflows with n8n and Airtable." },
  { role: "Flutter Intern", org: "Bytewise", dates: "Jun 2024 – Sep 2024", did: "Built a movie app and a social media app, using Provider for state management." },
  { role: "Flutter Co-Lead", org: "GDSC, COMSATS University Islamabad", dates: "Feb 2024 – Jul 2024", did: "Taught Flutter to fellow students and worked with teams across the community." },
];

export const skills = [
  { area: "Languages", items: "TypeScript, JavaScript, Java, C++, Python, Dart" },
  { area: "Frontend and mobile", items: "React, Next.js, Angular, Redux, Tailwind CSS, Flutter" },
  { area: "Backend and data", items: "Node.js, Express, Spring Boot, Kafka, PostgreSQL, MongoDB, MySQL, Redis, Prisma, Firebase" },
  { area: "AI and automation", items: "LangChain, LangGraph, RAG, Gemini, Groq, n8n, ParseHub, DrissionPage, Airtable" },
  { area: "DevOps and tools", items: "Docker, Kubernetes, Jenkins, AWS, Selenium, Git, Postman" },
];
