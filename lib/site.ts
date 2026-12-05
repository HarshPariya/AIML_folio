/**
 * Global site configuration — single source of truth for Harsh Pariya's
 * AI/ML & Agentic Engineering identity, SEO, links, and credentials.
 */
export const siteConfig = {
  name: "Harsh Pariya",
  role: "Agentic AI & Machine Learning Engineer",
  shortRole: "AI / ML Engineer",
  brandTagline: "AI / ML / AGENTIC ENGINEERING",
  tagline: "Production AI. Autonomous systems.",
  description:
    "Harsh Pariya — AI/ML & Agentic Engineering portfolio. Building autonomous multi-agent LangGraph systems, Model Context Protocol (MCP) tools, production RAG pipelines, and full-stack ML applications.",
  url: "https://www.harshpariya.dev",
  repoUrl: "https://github.com/HarshPariya/AIML_folio",
  avatar: "/harsh-pariya.jpg",
  locale: "en_US",
  email: "harshpariya195@gmail.com",
  phone: "+91 96019 86209",
  location: "Ahmedabad, Gujarat, India",
  availability: "Open to AI/ML Engineer & Agentic AI Internships / Full-Time Roles",
  resumeUrl: "/Harsh-Pariya-Resume.pdf",
  educationShort: "B.Tech CSE · Rai University (8.98 CGPA)",
  githubUsername: "HarshPariya",
  keywords: [
    "Harsh Pariya",
    "AI Engineer",
    "Machine Learning Engineer",
    "Agentic AI Engineer",
    "LangGraph",
    "Model Context Protocol",
    "MCP",
    "RAG",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "PyTorch",
    "TensorFlow",
    "Next.js",
    "FastAPI",
  ],
  links: {
    github: "https://github.com/HarshPariya",
    linkedin: "https://linkedin.com/in/harsh-pariya",
    twitter: "https://x.com/harshpariya_01",
    instagram: "https://instagram.com/_harshpariya_01",
    kaggle: "https://www.kaggle.com/harshpariya",
    huggingface: "https://huggingface.co/HarshPariya",
    portfolio: "https://www.harshpariya.dev",
  },
} as const;

export type SiteConfig = typeof siteConfig;
