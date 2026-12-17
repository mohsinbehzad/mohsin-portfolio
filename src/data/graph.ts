// The skill graph in the hero. Each link means "this was used here".
export type Kind = "me" | "project" | "role" | "skill";
export type GraphNode = { id: string; label: string; kind: Kind; href?: string; minor?: boolean };

const uses: Record<string, string[]> = {
  novique: ["nextjs", "typescript", "langgraph", "langchain", "rag", "postgresql", "prisma", "tailwind", "groq"],
  autimate: ["flutter"],
  quickchat: ["nextjs", "typescript", "express", "socketio", "kafka", "redis", "postgresql", "prisma", "docker"],
  connectgraph: ["cpp", "javascript"],
  clinic: ["java", "spring", "angular", "mongodb", "docker"],
  medbook: ["nextjs", "typescript", "tailwind", "groq", "n8n"],
  mern: ["javascript", "mongodb", "express", "docker", "jenkins", "selenium"],
  stella: ["spring", "angular", "java"],
  paramount: ["python", "n8n", "airtable"],
  bytewise: ["flutter"],
  gdsc: ["flutter"],
};

const places: GraphNode[] = [
  { id: "novique", label: "NOVIQUE", kind: "project", href: "#novique" },
  { id: "autimate", label: "AutiMate", kind: "project", href: "#autimate" },
  { id: "quickchat", label: "QuickChat", kind: "project", href: "#quickchat" },
  { id: "connectgraph", label: "ConnectGraph", kind: "project", href: "#connectgraph" },
  { id: "clinic", label: "Clinic System", kind: "project", href: "#clinic" },
  { id: "medbook", label: "MedBook PK", kind: "project", href: "#medbook" },
  { id: "mern", label: "MERN pipeline", kind: "project", href: "https://github.com/mohsinbehzad/mern-devops-jenkins", minor: true },
  { id: "stella", label: "Stella Technologies", kind: "role", href: "#experience", minor: true },
  { id: "paramount", label: "Paramount Intelligence", kind: "role", href: "#experience" },
  { id: "bytewise", label: "Bytewise", kind: "role", href: "#experience", minor: true },
  { id: "gdsc", label: "GDSC", kind: "role", href: "#experience", minor: true },
];

const skill = (id: string, label: string, minor = false): GraphNode => ({ id, label, kind: "skill", minor });

export const nodes: GraphNode[] = [
  { id: "me", label: "Mohsin", kind: "me" },
  ...places,
  skill("nextjs", "Next.js"), skill("typescript", "TypeScript"), skill("langgraph", "LangGraph"),
  skill("langchain", "LangChain", true), skill("rag", "RAG"), skill("postgresql", "PostgreSQL"),
  skill("prisma", "Prisma", true), skill("tailwind", "Tailwind", true), skill("groq", "Groq", true),
  skill("flutter", "Flutter"), skill("express", "Express", true), skill("socketio", "Socket.IO", true),
  skill("kafka", "Kafka"), skill("redis", "Redis"), skill("docker", "Docker"), skill("cpp", "C++"),
  skill("javascript", "JavaScript", true), skill("java", "Java"), skill("spring", "Spring Boot"),
  skill("angular", "Angular"), skill("mongodb", "MongoDB"), skill("n8n", "n8n"),
  skill("jenkins", "Jenkins", true), skill("selenium", "Selenium", true), skill("python", "Python"),
  skill("airtable", "Airtable", true),
];

export type Link = [string, string];
export const links: Link[] = [
  ...places.map((p): Link => ["me", p.id]),
  ...Object.entries(uses).flatMap(([from, tos]) => tos.map((to): Link => [from, to])),
];
