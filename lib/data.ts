import type { LucideIcon } from 'lucide-react';
import {
  Bot,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  LineChart,
  MessageSquare,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { siteConfig } from './site';

/* ------------------------------------------------------------------ */
/* Capabilities / Consulting-Style 3-Column Service Pillars            */
/* ------------------------------------------------------------------ */

export interface CapabilityItem {
  title: string;
  description: string;
  capabilities: string[];
  technology: string;
  href: string;
  cta: string;
  icon: LucideIcon;
}

export interface CapabilityGroup {
  groupLabel: string;
  image: string;
  alt: string;
  items: CapabilityItem[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    groupLabel: 'Agentic AI & LLMs',
    image: '/projects/aegiscode.png',
    alt: 'AegisCode autonomous multi-agent software engineering platform',
    items: [
      {
        title: 'Multi-Agent Systems & LangGraph',
        description:
          'Deterministic state-machine execution graphs coordinating specialized planner, researcher, coder, critic, and security agents.',
        capabilities: [
          'LangGraph dynamic state routing & retry bounds',
          'Model Context Protocol (MCP) tool execution',
          'Human-in-the-loop safety & risk-gated approvals',
        ],
        technology: 'LangGraph · LangChain · MCP · FastAPI SSE · Groq',
        href: '/projects/aegiscode',
        cta: 'Explore AegisCode architecture',
        icon: Bot,
      },
      {
        title: 'Production RAG & GraphRAG',
        description:
          'High-precision retrieval pipelines with token-level semantic chunking, AST code graphs, RRF reranking, and hallucination gates.',
        capabilities: [
          'Calibrated 0.65 cosine similarity relevance cutoffs',
          'Redis semantic query-hash caching (-45% latency)',
          'AST dependency graph + 384-dim vector indexing',
        ],
        technology: 'MongoDB Atlas Vector · Qdrant · Pinecone · PyMuPDF',
        href: '/projects/agentflow-ai',
        cta: 'Explore Agentflow-AI RAG',
        icon: Database,
      },
    ],
  },
  {
    groupLabel: 'Machine Learning & Vision',
    image: '/projects/telco-churn.png',
    alt: 'Telco Churn and Retention Intelligence SHAP dashboard',
    items: [
      {
        title: 'Predictive ML & Decision Intelligence',
        description:
          'Calibrated tabular classifiers and regressors paired with SHAP TreeExplainer attribution and cost-sensitive business thresholds.',
        capabilities: [
          'XGBoost, LightGBM, Random Forest & Linear SVM',
          'SHAP game-theoretic local feature explanations',
          'Zero-leakage Stratified CV & MLflow experiment tracking',
        ],
        technology: 'Python · Scikit-Learn · XGBoost · SHAP · MLflow',
        href: '/projects/telco-churn-retention',
        cta: 'Explore Telco Churn XAI',
        icon: LineChart,
      },
      {
        title: 'Deep Learning, NLP & Computer Vision',
        description:
          'Custom CNN architectures for medical imaging, encoder-decoder CNN+LSTM models, and high-throughput NLP classifiers.',
        capabilities: [
          'Custom TensorFlow/Keras CNNs (4-class MRI scans)',
          'InceptionV3 + LSTM multimodal image captioning',
          'TF-IDF n-gram + SVM/XGBoost sub-second text inference',
        ],
        technology: 'PyTorch · TensorFlow · Keras · OpenCV · Hugging Face',
        href: '/projects/brain-tumor-detection',
        cta: 'Explore Brain Tumor CNN',
        icon: Brain,
      },
    ],
  },
  {
    groupLabel: 'Full-Stack & MLOps',
    image: '/projects/leadflow-ai.png',
    alt: 'LeadFlow AI B2B sales automation & CRM platform',
    items: [
      {
        title: 'Full-Stack AI Platforms',
        description:
          'Shipping trained models and LLM agents inside responsive Next.js interfaces backed by async FastAPI and Node.js services.',
        capabilities: [
          'Next.js 14/15 App Router, React 19 & TypeScript',
          'Streaming SSE chat & real-time telemetry dashboards',
          'CRM, webhook & workflow automation (Twenty CRM, Zapier)',
        ],
        technology: 'Next.js · React · TypeScript · Tailwind CSS · FastAPI',
        href: '/projects/leadflow-ai',
        cta: 'Explore LeadFlow AI',
        icon: Code2,
      },
      {
        title: 'Containerized Inference & Reliability',
        description:
          'Taking notebooks into clean, repeatable production microservices with ephemeral sandboxes, schema checks, and CI test suites.',
        capabilities: [
          'Dockerized FastAPI REST & SSE inference endpoints',
          'Pydantic input validation & security AST scanning',
          'Automated unit/E2E suites & Vercel / Streamlit deploys',
        ],
        technology: 'Docker · Redis · MongoDB · Pydantic · GitHub Actions',
        href: '/projects/git-agent',
        cta: 'Explore Git Debug Agent',
        icon: Cloud,
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Hero Workbench Interactive Telemetry                                */
/* ------------------------------------------------------------------ */

export const heroWorkbenchViews = [
  {
    id: 'agentic',
    name: 'Agentic AI',
    label: 'Multi-Agent & RAG Performance',
    primaryLabel: 'Test & Gate Pass Rate',
    primaryValue: '100%',
    primaryBadge: '16/16 Suite',
    subNote: 'Agentflow-AI & Git Agent · Calibrated 0.65 gate',
    metric2Label: 'RAG Latency Cut',
    metric2Value: '-45%',
    metric2Sub: 'Redis semantic hash cache',
    metric3Label: 'Avg LLM Inference',
    metric3Value: '< 1.5s',
    metric3Sub: 'Groq LLaMA 3.3 70B',
    chartTitle: 'Latency & retrieval precision across iterations',
    data: [48, 56, 63, 71, 79, 86, 94, 100],
    labels: ['v0.1', 'Chunk', 'BM25', 'RRF', 'Gate', 'Cache', 'MCP', 'Prod'],
    channels: [
      { name: 'AegisCode', share: 42 },
      { name: 'Agentflow-AI', share: 34 },
      { name: 'Git Agent', share: 24 },
    ],
  },
  {
    id: 'ml',
    name: 'ML & NLP',
    label: 'Trained Model Benchmarks',
    primaryLabel: 'Peak Classifier Accuracy',
    primaryValue: '99.29%',
    primaryBadge: '0.998 AUC',
    subNote: 'Fake News Linear SVM · 44,898 articles trained',
    metric2Label: 'Telco Churn Recall',
    metric2Value: '93.85%',
    metric2Sub: 'tau* = 0.23 · 0.84 ROC-AUC',
    metric3Label: 'CA Housing R²',
    metric3Value: '85.03%',
    metric3Sub: 'XGBoost · 20,640 blocks',
    chartTitle: 'Benchmark accuracy vs baseline across models',
    data: [68, 74, 80.9, 84, 85.03, 90.4, 93.85, 99.29],
    labels: ['LR', 'RF', 'Resume', 'Telco', 'House', 'CV-Avg', 'Recall', 'SVM'],
    channels: [
      { name: 'Fake News SVM', share: 48 },
      { name: 'Telco XGBoost', share: 31 },
      { name: 'Resume XGBoost', share: 21 },
    ],
  },
  {
    id: 'vision',
    name: 'Vision CNN',
    label: 'Deep Learning & Multimodal',
    primaryLabel: 'CNN Test Accuracy',
    primaryValue: '86.25%',
    primaryBadge: '0.94 AUC',
    subNote: 'Brain Tumor MRI Classifier · 7,200 scans · 4 classes',
    metric2Label: 'MRI Dataset Scale',
    metric2Value: '7,200',
    metric2Sub: 'Augmented TensorFlow pipeline',
    metric3Label: 'Caption Vocab',
    metric3Value: '~8.8K',
    metric3Sub: 'InceptionV3 + LSTM (2048-d)',
    chartTitle: 'Class distribution across MRI & Vision tasks',
    data: [28, 25, 24, 23],
    labels: ['Glioma', 'Meningioma', 'Pituitary', 'No Tumor'],
    channels: [
      { name: 'Brain MRI CNN', share: 54 },
      { name: 'VisionCaption', share: 29 },
      { name: 'Scout Vision', share: 17 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* About + Counters + Journey Timeline                                 */
/* ------------------------------------------------------------------ */

export const aboutParagraphs = [
  "I'm Harsh Pariya, a B.Tech Computer Science student at Rai University, Ahmedabad (8.98 CGPA) focused on Agentic AI, Machine Learning, and Production AI Engineering. I spend my time building systems that run cleanly in production rather than staying trapped in notebooks.",
  "Across two AI internships at Codage Habitation and Codec Technologies India, I've architected LangGraph state-machine agents, Model Context Protocol (MCP) tool servers, 0.65-gated RAG pipelines, and containerized FastAPI + Docker ML services.",
  "Whether it's a 6-agent autonomous SWE platform (AegisCode), a SHAP-explained churn retention engine, or a 99.29%-accurate NLP classifier, I care deeply about measurable accuracy, low-latency inference, clean TypeScript/Python architecture, and real user impact.",
];

export const credibilityStats = [
  { value: '17+', label: 'Shipped AI/ML, Agentic & web projects' },
  { value: '1,900+', label: 'GitHub contributions across 36+ repos' },
  { value: '8.98 / 10', label: 'B.Tech CSE CGPA · Rai University' },
  { value: '4 Offers', label: 'AI, ML, Python & Full-Stack internships' },
];

export const journey = [
  {
    year: '2024 – 2028',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Rai University, Ahmedabad · CGPA 8.98 / 10',
    description:
      'Coursework in Data Structures & Algorithms, OOP, Machine Learning, Deep Learning, Probability & Statistics, DBMS, Operating Systems, and Software Engineering. Industrial exposure at Adani Power Plant & Mundra Port (PLCs, SCADA & cybersecurity).',
  },
  {
    year: 'Dec 2025',
    title: 'Full-Stack Development Intern Offer',
    org: 'Codveda Technologies',
    description:
      'Received internship offer to architect full-stack and AI-backed web applications end-to-end, mastering REST APIs, version control, and cloud deployments.',
  },
  {
    year: 'May – Jul 2026',
    title: 'Artificial Intelligence Intern',
    org: 'Codec Technologies India (Remote)',
    description:
      'Built ML models and NLP preprocessing pipelines with Python, Scikit-Learn, Pandas, and NumPy. Benchmarked XGBoost, SVM, and Random Forest via cross-validation to achieve 90%+ validation accuracy and containerized inference endpoints using FastAPI & Docker.',
  },
  {
    year: 'Jul 2026 – Present',
    title: 'Agentic AI Intern',
    org: 'Codage Habitation, Ahmedabad (On-site)',
    description:
      'Architecting enterprise Agentic AI systems using Python, LangGraph, and open-source LLMs. Engineered dynamic state-machine execution graphs (retrieve_only, tool_only, answer_directly), MCP tool bindings, HITL approval rails, and vector-cached RAG cutting latency by 45%.',
  },
  {
    year: '2024 – Present',
    title: 'Open Source & Competitive Problem Solving',
    org: '1,900+ GitHub Contributions · 200+ DSA Problems',
    description:
      'Shipped 17+ verified AI/ML and web apps publicly. Solved 200+ DSA problems on LeetCode & GeeksforGeeks and actively competed in AMD Slingshot Ideathon and Google Developer Group (GDG) AI hackathons.',
  },
];

/* ------------------------------------------------------------------ */
/* Skills & Tech Matrix                                                */
/* ------------------------------------------------------------------ */

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
  tags: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Agentic AI & LLMs',
    icon: Bot,
    skills: [
      { name: 'LangGraph & Multi-Agent Graphs', level: 92 },
      { name: 'Model Context Protocol (MCP)', level: 88 },
      { name: 'Prompt & Context Engineering', level: 90 },
      { name: 'Groq API, LLaMA 3.3 & Hugging Face', level: 86 },
      { name: 'LoRA / PEFT SFT & Guardrails', level: 78 },
    ],
    tags: [
      'LangGraph',
      'LangChain',
      'MCP',
      'Prompt Engineering',
      'Context Optimization',
      'Hallucination Mitigation',
      'LoRA / PEFT SFT',
      'Hugging Face',
      'Groq API',
      'LLaMA 3.3',
    ],
  },
  {
    title: 'RAG & Vector Search',
    icon: Database,
    skills: [
      { name: 'Production RAG & Semantic Chunking', level: 90 },
      { name: 'GraphRAG & AST Code Intelligence', level: 86 },
      { name: 'Hybrid Search & RRF Reranking', level: 84 },
      { name: 'MongoDB Atlas Vector, Qdrant, Pinecone', level: 85 },
    ],
    tags: [
      'MongoDB Atlas Vector',
      'Pinecone',
      'ChromaDB',
      'Qdrant',
      'Milvus',
      'GraphRAG',
      'Hybrid Search',
      'RRF Reranking',
      'Sentence Transformers',
    ],
  },
  {
    title: 'Machine Learning & Deep Learning',
    icon: Brain,
    skills: [
      { name: 'Python & Scikit-Learn', level: 93 },
      { name: 'XGBoost, SVM & Random Forest', level: 90 },
      { name: 'PyTorch & TensorFlow / Keras', level: 84 },
      { name: 'CNN (InceptionV3), LSTM & NLP', level: 82 },
      { name: 'SHAP Explainability & Feature Eng.', level: 85 },
    ],
    tags: [
      'Python',
      'Scikit-Learn',
      'PyTorch',
      'TensorFlow',
      'Keras',
      'XGBoost',
      'Random Forest',
      'CNN',
      'LSTM',
      'SVM',
      'SHAP',
      'TF-IDF',
    ],
  },
  {
    title: 'Backend, Full-Stack & MLOps',
    icon: Terminal,
    skills: [
      { name: 'FastAPI (REST & SSE Streaming)', level: 90 },
      { name: 'Next.js 14/15, React 19 & TypeScript', level: 88 },
      { name: 'Docker, Redis & CI/CD', level: 82 },
      { name: 'Pandas, NumPy, PyMuPDF & Pydantic', level: 91 },
    ],
    tags: [
      'FastAPI',
      'Docker',
      'Redis',
      'Next.js 14/15',
      'TypeScript',
      'Node.js',
      'Express',
      'SSE Streaming',
      'Vercel',
      'Streamlit',
      'GitHub Actions',
      'n8n',
    ],
  },
];

export const languages = [
  { name: 'English', proficiency: 'Fluent / Professional' },
  { name: 'Hindi', proficiency: 'Fluent' },
  { name: 'Gujarati', proficiency: 'Native' },
];

export const softSkills = [
  'Production-First Ownership',
  'Fast Paper-to-Code Execution',
  'System Architecture & Design',
  'Clear Technical Documentation',
  'Cross-Functional Collaboration',
];

export const radarSkills = [
  { axis: 'Agentic AI', value: 92 },
  { axis: 'RAG / Vector', value: 90 },
  { axis: 'Classical ML', value: 90 },
  { axis: 'Deep Learning', value: 83 },
  { axis: 'NLP', value: 86 },
  { axis: 'Full-Stack', value: 88 },
  { axis: 'MLOps', value: 80 },
];

/* ------------------------------------------------------------------ */
/* Interactive Tech Stack Network Graph                                */
/* ------------------------------------------------------------------ */

export const techGraph = {
  nodes: [
    { id: 'Python', group: 'lang' },
    { id: 'LangGraph', group: 'ai' },
    { id: 'MCP', group: 'ai' },
    { id: 'LLaMA 3.3', group: 'ai' },
    { id: 'GraphRAG', group: 'data' },
    { id: 'PyTorch', group: 'framework' },
    { id: 'TensorFlow', group: 'framework' },
    { id: 'Scikit-Learn', group: 'framework' },
    { id: 'XGBoost', group: 'framework' },
    { id: 'SHAP', group: 'framework' },
    { id: 'MongoDB Vector', group: 'data' },
    { id: 'Qdrant', group: 'data' },
    { id: 'Redis', group: 'data' },
    { id: 'FastAPI', group: 'product' },
    { id: 'Next.js 15', group: 'product' },
    { id: 'TypeScript', group: 'lang' },
    { id: 'Docker', group: 'cloud' },
    { id: 'GitHub Actions', group: 'cloud' },
    { id: 'Vercel', group: 'cloud' },
    { id: 'MLflow', group: 'cloud' },
  ],
  links: [
    ['Python', 'LangGraph'],
    ['Python', 'PyTorch'],
    ['Python', 'TensorFlow'],
    ['Python', 'Scikit-Learn'],
    ['Python', 'FastAPI'],
    ['LangGraph', 'MCP'],
    ['LangGraph', 'LLaMA 3.3'],
    ['LangGraph', 'GraphRAG'],
    ['GraphRAG', 'MongoDB Vector'],
    ['GraphRAG', 'Qdrant'],
    ['FastAPI', 'Redis'],
    ['FastAPI', 'Docker'],
    ['FastAPI', 'Next.js 15'],
    ['Next.js 15', 'TypeScript'],
    ['Next.js 15', 'Vercel'],
    ['Scikit-Learn', 'XGBoost'],
    ['XGBoost', 'SHAP'],
    ['XGBoost', 'MLflow'],
    ['Docker', 'GitHub Actions'],
    ['MCP', 'FastAPI'],
  ] as [string, string][],
};

/* ------------------------------------------------------------------ */
/* 6-Stage AI Production Lifecycle (Orbital Walkthrough)               */
/* ------------------------------------------------------------------ */

export interface LifecycleStage {
  title: string;
  short: string;
  icon: LucideIcon;
  eyebrow: string;
  description: string;
  input: string;
  work: string;
  output: string;
  example: string;
}

export const aiLifecycleStages: LifecycleStage[] = [
  {
    title: 'Define the problem & data hygiene',
    short: 'Data & Framing',
    icon: Database,
    eyebrow: '01 / UNDERSTAND',
    description:
      'Establish the exact business objective, asymmetric cost trade-offs, and leakage-free train/validation splits before picking a model.',
    input: 'Raw CSVs, PDFs, MRI scans, or AST repository graphs',
    work: 'Enforce schema checks, stratified splitting, and token-level chunking (300–500 tokens, 15% overlap).',
    output: 'Clean feature pipelines and authoritative evaluation baselines',
    example:
      'In Telco Churn Intelligence, framed retention around Expected Loss (Prob × CLV) rather than raw accuracy.',
  },
  {
    title: 'Architect representations & retrieval',
    short: 'Features & RAG',
    icon: Layers,
    eyebrow: '02 / RETRIEVE',
    description:
      'Engineer discriminative features or hybrid vector + dependency-graph retrieval layers that give models grounded context.',
    input: 'Tokenized text, tabular cohorts, or AST symbol dependency trees',
    work: 'Apply TF-IDF n-grams, Sentence Transformers, Hybrid RRF reranking, and Redis semantic query caching.',
    output: 'Sub-second retrieval with 45% lower latency and grounded citations',
    example:
      'Git Debug Agent fuses TypeScript AST call graphs with 384-d semantic vectors via Reciprocal Rank Fusion.',
  },
  {
    title: 'Design models & state machines',
    short: 'Model & Graph',
    icon: Cpu,
    eyebrow: '03 / ORCHESTRATE',
    description:
      'Train calibrated ML/DL models or build deterministic LangGraph multi-agent workflows with explicit role separation.',
    input: 'Feature matrices, labeled MRI tensors, or structured tool schemas',
    work: 'Train XGBoost/SVM/CNN architectures or wire Supervisor, Coder, Critic & MCP Executor graph nodes.',
    output: 'Specialized, auditable intelligence without single-prompt collapse',
    example:
      'AegisCode isolates Planner, Researcher, Coder, Tester, Security, and Reviewer agents inside LangGraph.',
  },
  {
    title: 'Benchmark, calibrate & explain',
    short: 'Eval & XAI',
    icon: LineChart,
    eyebrow: '04 / VALIDATE',
    description:
      'Measure ROC-AUC, PR-AUC, F1, and recall against real baselines, and surface local explanations stakeholders trust.',
    input: 'Holdout predictions and multi-step agent execution traces',
    work: 'Optimize cost-sensitive thresholds (e.g., tau*=0.23) and attach SHAP TreeExplainer attributions.',
    output: 'Verified metrics (99.29% SVM, 0.84 ROC-AUC, 100% E2E suites)',
    example:
      'Telco Churn surfaces per-customer SHAP drivers so retention teams know why an account is at risk.',
  },
  {
    title: 'Enforce guardrails & MCP safety',
    short: 'Guardrails & MCP',
    icon: Workflow,
    eyebrow: '05 / SAFEGUARD',
    description:
      'Prevent hallucinations and unsafe mutations with similarity gates, Pydantic contracts, ephemeral sandboxes, and HITL rails.',
    input: 'Candidate LLM tool calls, patches, and external API actions',
    work: 'Enforce 0.65 cosine relevance gates, ephemeral Docker test runners, and human confirmation dialogs.',
    output: 'Zero silent hallucinations and zero unverified production writes',
    example:
      'Agentflow-AI declines low-confidence queries (<0.65) cleanly via a Clarify node instead of guessing.',
  },
  {
    title: 'Containerize & ship to production',
    short: 'Deploy & Monitor',
    icon: Sparkles,
    eyebrow: '06 / SHIP',
    description:
      'Package models behind async FastAPI SSE services and responsive Next.js interfaces deployed cleanly to Vercel, Render, or Streamlit.',
    input: 'Serialized weights, Dockerfiles, and typed Next.js App Router UIs',
    work: 'Expose REST/SSE endpoints, audit logs in MongoDB Atlas, and interactive frontend workbenches.',
    output: 'Live public endpoints ready for real users and hiring reviews',
    example:
      'All 17+ projects ship with public live demos, source code, and documented architecture case studies.',
  },
];

/* ------------------------------------------------------------------ */
/* Projects + Case Studies (All 17 Verified Projects)                  */
/* ------------------------------------------------------------------ */

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  problem: string;
  dataset: string;
  architecture: string;
  modelSelection: string;
  training: string;
  evaluation: { metric: string; value: string }[];
  results: string;
  learnings: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  tech: string[];
  links: { github?: string; demo?: string };
  metrics: ProjectMetric[];
  featured: boolean;
  type: 'agentic' | 'ml' | 'dev';
  caseStudy: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: 'aegiscode',
    title: 'AegisCode',
    category: 'Autonomous Multi-Agent · SWE Platform',
    tagline:
      'Enterprise autonomous AI software engineering platform coordinating 6 specialized agents with Docker sandboxes and security guardrails.',
    description:
      'An enterprise-grade autonomous software engineering platform coordinating specialized agents (Supervisor, Researcher, Coder, Tester, Security, Reviewer) to inspect GitHub repositories, plan modifications, execute code in isolated sandboxes, run regression suites, verify security guardrails, and open verified Pull Requests.',
    image: '/projects/aegiscode.png',
    tech: [
      'Python',
      'FastAPI',
      'LangGraph',
      'Next.js 15',
      'Docker Sandbox',
      'MongoDB Atlas',
      'MCP',
      'TypeScript',
    ],
    links: {
      github: 'https://github.com/HarshPariya/AegisCode',
      demo: 'https://aegis-code-tau.vercel.app/',
    },
    metrics: [
      { label: 'Agents', value: '6 Roles' },
      { label: 'Execution', value: 'Docker Sandbox' },
      { label: 'Safety', value: 'Policy Engine' },
    ],
    featured: true,
    type: 'agentic',
    caseStudy: {
      problem:
        'Autonomous coding assistants often produce hallucinated patches, introduce security vulnerabilities, or overwrite code without proper isolation, test verification, or human sign-off on critical production branches.',
      dataset:
        'Multi-repository AST call graphs, commit histories, GitHub issue specifications, and dependency trees parsed in real-time.',
      architecture:
        'LangGraph deterministic state machine orchestrating 6 specialized agents (Supervisor, Researcher, Coder, Tester, Security, Reviewer). Backed by FastAPI SSE event broadcasting, MongoDB Atlas audit storage, pluggable Docker sandboxes for untrusted code execution, and a responsive Next.js 15 command center.',
      modelSelection:
        'Hybrid LLM routing leveraging high-capacity reasoning models for task planning and code architecture, with low-latency models for AST parsing and code reviews. Implements Model Context Protocol (MCP) and Agent-to-Agent (A2A) capability negotiation.',
      training:
        'Rigorous prompt engineering, bounded repair loops (max 3 diagnostic retry iterations on failed tests), input prompt-injection filtering, and security AST scanning for SSRF, injections, and leaked secrets.',
      evaluation: [
        { metric: 'Specialized Agents', value: '6 Roles' },
        { metric: 'Sandbox Isolation', value: '100% Ephemeral' },
        { metric: 'Approval Flow', value: 'Risk-Gated' },
      ],
      results:
        'A production-ready AI software engineering platform deployed across Vercel and Render, capable of autonomous bug fixing, regression testing, and opening production-verified GitHub Pull Requests with full audit trails.',
      learnings: [
        'Multi-agent specialization prevents single-prompt hallucination cascades.',
        'Running test executions inside ephemeral Docker containers is essential for safe autonomous code execution.',
        'Risk-gated human-in-the-loop checkpoints build critical developer trust before mutating repositories.',
      ],
    },
  },
  {
    slug: 'telco-churn-retention',
    title: 'Telco Churn & Retention Intelligence',
    category: 'Machine Learning · Decision Intelligence · XAI',
    tagline:
      'Production ML & XAI platform identifying subscriber churn, SHAP root causes, and CLV retention prioritization.',
    description:
      'A production-grade machine learning platform that predicts customer churn probabilities across 7,043 telecom accounts, explains exact feature drivers using SHAP TreeExplainer, and optimizes retention campaigns using Customer Lifetime Value (CLV) and a cost-sensitive threshold (tau*=0.23) to cut promotional margin erosion by >85%.',
    image: '/projects/telco-churn.png',
    tech: ['Python 3.11', 'Scikit-Learn', 'XGBoost', 'FastAPI', 'Streamlit', 'SHAP', 'Docker', 'MLflow'],
    links: {
      github: 'https://github.com/HarshPariya/telco-churn-retention-intelligence',
      demo: 'https://telco-churn-retention-intelligence.streamlit.app/',
    },
    metrics: [
      { label: 'ROC-AUC', value: '0.84' },
      { label: 'Recall @ tau*', value: '93.85%' },
      { label: 'Promo Savings', value: '>85%' },
    ],
    featured: true,
    type: 'ml',
    caseStudy: {
      problem:
        'Telecommunication providers suffer high customer turnover. Blanket 15% promotional discounts across all accounts cause massive margin erosion (>$205K/quarter), while selecting customers on raw probability alone wastes call center capacity on low-value trialists.',
      dataset:
        '7,043 subscriber accounts from IBM Cognos Telco dataset across 21 demographic, service, and contract attributes with strict zero-leakage stratified splits.',
      architecture:
        'End-to-end ML pipeline with ColumnTransformer preprocessing, XGBoost classification, MLflow experiment tracking, SHAP TreeExplainer local attribution, an asynchronous FastAPI REST microservice, and an executive Streamlit decision dashboard.',
      modelSelection:
        'Benchmarked Logistic Regression, Random Forest, LightGBM, and XGBoost. XGBoost achieved top holdout discrimination (ROC-AUC 0.84, PR-AUC 0.63). Calibrated threshold optimization at tau*=0.23 balances false negatives against discount costs.',
      training:
        'Stratified 80/20 train/test split with zero-leakage feature pipelines. Cost-sensitive threshold search tuned to capture 93.85% of churning accounts while targeting high-CLV subscribers.',
      evaluation: [
        { metric: 'Holdout ROC-AUC', value: '0.84' },
        { metric: 'Churn Recall', value: '93.85%' },
        { metric: 'Promo Efficiency', value: '>85% Saved' },
      ],
      results:
        'A live Streamlit intelligence application and FastAPI service delivering real-time churn scoring, directional SHAP explanations, cohort charts, and prioritized outreach queues.',
      learnings: [
        'Ranking outreach by Expected Loss (Probability × CLV) delivers superior capital efficiency.',
        'Calibrated thresholds (tau*=0.23) are crucial in asymmetric cost business problems.',
        'SHAP TreeExplainer provides frontline reps with clear, actionable retention talking points.',
      ],
    },
  },
  {
    slug: 'agentflow-ai',
    title: 'Agentflow-AI',
    category: 'Autonomous Agents · LangGraph · MCP · RAG',
    tagline:
      'Production enterprise operations copilot implementing "Ask, Retrieve, Act" with LangGraph, MCP, and a 0.65 cosine gate.',
    description:
      'An autonomous operations copilot that dynamically decides at runtime whether an incoming query requires private knowledge base retrieval (RAG), external tool execution via Model Context Protocol (MCP), a multi-step chained combination, or targeted clarification—accelerated by Redis caching (-45% latency) and MongoDB Atlas audit logs.',
    image: '/projects/agentflow-ai.png',
    tech: [
      'Python',
      'FastAPI',
      'LangGraph',
      'MCP',
      'Redis',
      'MongoDB Atlas',
      'Next.js 14',
      'PyMuPDF',
    ],
    links: {
      github: 'https://github.com/HarshPariya/Agentflow-AI',
      demo: 'https://agentflow-ai-lime.vercel.app/',
    },
    metrics: [
      { label: 'Relevance Gate', value: '0.65 Cutoff' },
      { label: 'Latency Cut', value: '-45%' },
      { label: 'Test Pass', value: '16/16 (100%)' },
    ],
    featured: true,
    type: 'agentic',
    caseStudy: {
      problem:
        'Enterprise operations teams waste time toggling between static policy documents and internal transactional tools. Existing chatbots either hallucinate answers or lack safe multi-step tool execution.',
      dataset:
        '26+ enterprise policy markdown and PDF documents ingested via a dual PyMuPDF + PyPDF pipeline using 300–500 token chunking with ~15% overlap, paired with transactional order and ticket schemas.',
      architecture:
        'LangGraph pattern-driven state machine with Planner, Retriever, Tool Executor (FastMCP async client), Responder, and Clarify nodes. Coupled with a FastAPI SSE streaming backend, Redis query-hash caching, MongoDB Atlas audit logging, and Next.js 14 UI.',
      modelSelection:
        'LLM planner dynamically routes queries into retrieve_only, tool_only, retrieve_and_tool, or answer_directly via structured JSON reasoning. A calibrated 0.65 cosine similarity gate routes low-confidence retrieval to Clarify.',
      training:
        'Strict human-in-the-loop confirmation checkpoints for state-altering actions and resilient JSON extraction prompts eliminating fragile keyword routing.',
      evaluation: [
        { metric: 'Test Suite Pass', value: '100% (16/16)' },
        { metric: 'Similarity Gate', value: '0.65 Cutoff' },
        { metric: 'Latency Reduction', value: '45% Cut' },
      ],
      results:
        'An enterprise copilot resolving complex multi-step operational queries, citing authoritative documentation, executing MCP tools safely, and rendering step-level audit traces.',
      learnings: [
        'A calibrated relevance threshold (0.65) prevents hallucinations by letting agents decline uncertain retrievals.',
        'Separating tool execution behind MCP decouples the agent core from internal APIs.',
        'HITL confirmation dialogs provide enterprise safety without degrading UX.',
      ],
    },
  },
  {
    slug: 'leadflow-ai',
    title: 'LeadFlow AI',
    category: 'Autonomous Agents · CRM Automation',
    tagline:
      'Autonomous B2B sales operations platform orchestrating lead capture, Groq LLaMA 3.3 scoring, Twenty CRM, and Zapier.',
    description:
      'An enterprise-grade B2B sales automation platform. It autonomously captures incoming prospects, enforces normalized email duplicate prevention in MongoDB Atlas, executes real-time AI qualification using Groq Llama 3.3 70B, synchronizes CRM records to Twenty CRM, and triggers replay-hardened Zapier routing across 10 production KPIs.',
    image: '/projects/leadflow-ai.png',
    tech: ['Next.js 15', 'TypeScript', 'Groq Llama 3.3', 'Twenty CRM', 'MongoDB Atlas', 'Zapier', 'Tailwind CSS v4'],
    links: {
      github: 'https://github.com/HarshPariya/LeadFlow-AI',
      demo: 'https://lead-flow-ai-rust.vercel.app/',
    },
    metrics: [
      { label: 'AI Engine', value: 'Llama 3.3 70B' },
      { label: 'Pipeline KPIs', value: '10 Live' },
      { label: 'Inference', value: '< 1.5s' },
    ],
    featured: true,
    type: 'agentic',
    caseStudy: {
      problem:
        'B2B sales teams spend excessive hours manually vetting leads, triaging duplicate records, and updating disparate CRMs without instant qualification.',
      dataset:
        'Inbound prospect payloads and enterprise contact inquiries processed through normalized email indexing to enforce complete duplicate prevention.',
      architecture:
        'Built on Next.js 15 App Router with server actions, Groq Llama 3.3 structured JSON scoring (0–100), native REST adapters for Twenty CRM Person/Company/Opportunity upserts, and hardened Zapier catch-hook webhooks.',
      modelSelection:
        'Groq-hosted Llama 3.3 70B delivers ultra-low latency structured scoring paired with deterministic priority tiers (HIGH 80–100, MEDIUM 50–79, LOW 0–49).',
      training:
        'Structured prompt contracts with JSON schema validation, cryptographic unique event IDs for replay protection, and 3-path conditional Gmail routing.',
      evaluation: [
        { metric: 'LLM Inference', value: '< 1.5s' },
        { metric: 'Live KPIs', value: '10 Metrics' },
        { metric: 'Pipeline Stages', value: '7 Stages' },
      ],
      results:
        'A live B2B sales platform featuring 10 operational KPIs, Kanban and Table deal views, audit logs, and verified Twenty CRM + Zapier dispatch.',
      learnings: [
        'Pairing deterministic threshold rules with LLM reasoning ensures predictable downstream routing.',
        'Email normalization at ingestion eliminates downstream CRM duplication.',
      ],
    },
  },
  {
    slug: 'git-agent',
    title: 'Git Debug Agent',
    category: 'Autonomous Agents · Code Intelligence · GraphRAG',
    tagline:
      'Autonomous Git debugging & code intelligence platform powered by GraphRAG, TypeScript ASTs, and a 28-state engine.',
    description:
      'An autonomous debugging and code intelligence platform that isolates defect root causes using GraphRAG and TypeScript AST intelligence, performs 4-way merge conflict resolution, validates patches with Critic Agent guardrails, runs CI pipeline triage, and coordinates safe Git operations with 19 operation safety tiers.',
    image: '/projects/git-agent.png',
    tech: ['Node.js 22', 'TypeScript', 'GraphRAG', 'Groq Llama 3.3', 'Express.js', 'MongoDB Atlas', 'AST Parser'],
    links: {
      github: 'https://github.com/HarshPariya/git-agent',
      demo: 'https://git-agent-pi.vercel.app/',
    },
    metrics: [
      { label: 'State Engine', value: '28 States' },
      { label: 'Code Intel', value: 'GraphRAG + AST' },
      { label: 'Test Suites', value: '10 (100%)' },
    ],
    featured: true,
    type: 'agentic',
    caseStudy: {
      problem:
        'Software debugging, regression isolation, and merge conflict resolution across complex codebases are tedious and risky when unvetted patches hit protected branches.',
      dataset:
        'Multi-repository codebases analyzed via TypeScript Compiler AST extraction, generating 384-dimensional semantic vectors and symbol dependency graphs.',
      architecture:
        'A 28-state autonomous state machine orchestrating TaskPlanner, ContextBuilder, HypothesisEngine, CriticAgent, and PatchEngine with Express SSE streaming and safe execFile Git wrappers.',
      modelSelection:
        'Groq Llama 3.3 70B integrated with Hybrid Reciprocal Rank Fusion (RRF) for precise cross-file symbol retrieval.',
      training:
        '10 comprehensive automated test suites covering Git engine safety tiers, agent state transitions, recovery snapshots, and GraphRAG security.',
      evaluation: [
        { metric: 'Test Suite Pass', value: '100% (10 Suites)' },
        { metric: 'Agent States', value: '28 States' },
        { metric: 'Git Ops Tiers', value: '19 Operations' },
      ],
      results:
        'A 9-view code intelligence platform supporting automated Git bisect, snapshot rollbacks, CI triage, and 4-way merge conflict resolution.',
      learnings: [
        'AST symbol indexing plus dependency graph traversal outperforms naive vector chunk search.',
        'A dedicated Critic Agent gate catches regressions before commits land.',
      ],
    },
  },
  {
    slug: 'ai-assistant-platform',
    title: 'AI Career & Research Platform',
    category: 'Generative AI · Full-Stack AI',
    tagline:
      'Comprehensive 6-module AI workspace for ATS Resume Review, PDF RAG Chat, Research Agent, Vision Q&A & Interview Prep.',
    description:
      'An advanced AI platform integrating 6 specialized engines: ATS Resume Reviewer, RAG PDF Chatbot, Research Agent, Vision Q&A, Interview Assistant, and General AI Chat. Powered by LangChain, Groq LLaMA 3.1 & Llama 4 Scout Vision, MongoDB Vector Search, Next.js, and FastAPI.',
    image: '/projects/ai-assistant.png',
    tech: ['Next.js', 'FastAPI', 'Groq', 'LLaMA 3.1', 'Llama 4 Scout Vision', 'MongoDB Vector', 'TypeScript'],
    links: {
      github: 'https://github.com/HarshPariya/AI-Assistant-Frontend',
      demo: 'https://ai-assistant-gamma-sable.vercel.app/',
    },
    metrics: [
      { label: 'AI Engines', value: '6 Modules' },
      { label: 'Engine', value: 'Groq LPU' },
      { label: 'Latency', value: '~2s' },
    ],
    featured: true,
    type: 'agentic',
    caseStudy: {
      problem:
        'Students and engineers juggle scattered AI tools for resume reviews, interview prep, PDF research, and vision Q&A.',
      dataset:
        'Multimodal inputs across PDFs, images, and conversational threads indexed via MongoDB Vector Search.',
      architecture:
        'Decoupled Next.js frontend and FastAPI backend orchestrating 6 specialized AI modules via LangChain and Groq.',
      modelSelection:
        'Groq LPU inference running LLaMA 3.1 for text reasoning and Llama 4 Scout Vision for multimodal image Q&A.',
      training:
        'Specialized persona prompts, structured ATS rubric extraction, and multi-document vector retrieval.',
      evaluation: [
        { metric: 'Response Time', value: '~2s' },
        { metric: 'AI Modules', value: '6 Engines' },
        { metric: 'Deployment', value: 'Vercel + API' },
      ],
      results:
        'A unified full-stack AI career and research suite deployed live on Vercel.',
      learnings: [
        'Purpose-scoped modules deliver significantly higher utility than generic chatbots.',
        'Decoupled frontend and backend repos enforce cleaner API contracts.',
      ],
    },
  },
  {
    slug: 'fake-news-detection',
    title: 'Fake News Detection NLP',
    category: 'NLP · Classification',
    tagline:
      '99.29% accurate real-time misinformation classifier using Linear SVM & TF-IDF trained on 44,898 articles.',
    description:
      'TruthLens detects fake news with 99.29% accuracy by analyzing linguistic patterns in news articles using a Linear SVM trained on 44,898 real and fake articles, delivering results in ~0.1 seconds on Streamlit.',
    image: '/projects/fake-news-detection.png',
    tech: ['Python', 'Linear SVM', 'TF-IDF', 'NLP', 'Streamlit'],
    links: {
      github: 'https://github.com/HarshPariya/fake-news-detection-nlp',
      demo: 'https://fake-news-detection-nlp-01.streamlit.app/',
    },
    metrics: [
      { label: 'Test Accuracy', value: '99.29%' },
      { label: 'F1 Score', value: '0.99' },
      { label: 'Articles', value: '44.8K' },
    ],
    featured: true,
    type: 'ml',
    caseStudy: {
      problem:
        'Misinformation spreads faster than manual fact-checking. Needed a sub-second NLP classifier accessible through a paste-and-verify web UI.',
      dataset:
        '44,898 articles from the ISOT Fake News Dataset (23,481 real Reuters + 21,417 fake articles), cleaned, lemmatized, and vectorized.',
      architecture:
        'TF-IDF vectorizer (10K max features, 1–2 n-grams) feeding a Linear SVM classifier served inside a Streamlit web interface.',
      modelSelection:
        'Linear SVM outperformed Multinomial Naïve Bayes and Logistic Regression at 99.29% accuracy and 0.99 F1.',
      training:
        'Stratified 80/20 split with GridSearch hyperparameter tuning over regularization C (0.1–10), serialized with joblib.',
      evaluation: [
        { metric: 'Test Accuracy', value: '99.29%' },
        { metric: 'F1 Score', value: '0.99' },
        { metric: 'Inference', value: '~0.1s' },
      ],
      results:
        'Live at fake-news-detection-nlp-01.streamlit.app delivering instant REAL/FAKE verdicts with confidence scores.',
      learnings: [
        'Linear SVM scales remarkably well across sparse high-dimensional TF-IDF bigram spaces.',
        'Streamlit makes trained NLP pipelines immediately testable by non-technical users.',
      ],
    },
  },
  {
    slug: 'brain-tumor-detection',
    title: 'Brain Tumor Detection CNN',
    category: 'Deep Learning · Computer Vision · CNN',
    tagline:
      'Custom TensorFlow/Keras CNN classifying MRI brain scans into 4 clinical classes with 86.25% accuracy.',
    description:
      'A deep learning application analyzing MRI brain scans to instantly classify Glioma, Meningioma, Pituitary Tumor, or No Tumor across 7,200 medical images with 86.25% test accuracy and 0.94 ROC-AUC.',
    image: '/projects/brain-tumor-detection.png',
    tech: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Next.js', 'Vercel'],
    links: {
      github: 'https://github.com/HarshPariya/Brain-tumor-detection-cnn',
      demo: 'https://brain-tumor-detection-cnn.vercel.app/',
    },
    metrics: [
      { label: 'Accuracy', value: '86.25%' },
      { label: 'MRI Scans', value: '7,200' },
      { label: 'Classes', value: '4' },
    ],
    featured: true,
    type: 'ml',
    caseStudy: {
      problem:
        'MRI scan triage requires careful radiological review. Built an accessible deep-learning classifier to rapidly classify 4 tumor categories.',
      dataset: '7,200 brain MRI images across Glioma, Meningioma, Pituitary Tumor, and No Tumor.',
      architecture:
        'Custom multi-layer Convolutional Neural Network in TensorFlow/Keras paired with an interactive Next.js upload UI on Vercel.',
      modelSelection:
        'Custom CNN chosen for spatial hierarchy extraction on grayscale/RGB medical scan features.',
      training:
        'Trained with image augmentation, categorical crossentropy loss, and Adam optimizer across 7,200 scans.',
      evaluation: [
        { metric: 'Test Accuracy', value: '86.25%' },
        { metric: 'ROC-AUC', value: '0.94' },
        { metric: 'Training Scans', value: '7,200' },
      ],
      results:
        'Deployed web application returning instant 4-class predictions and confidence distributions on uploaded MRI images.',
      learnings: [
        'Data augmentation prevents overfitting on constrained medical imaging datasets.',
        'Clean web upload UX bridges raw Keras models to practical clinical demos.',
      ],
    },
  },
  {
    slug: 'resume-screening-ai',
    title: 'Resume Screening AI',
    category: 'NLP · Multi-Class ML',
    tagline:
      'Automated PDF resume classifier using XGBoost + TF-IDF predicting 22+ job categories in under 1 second.',
    description:
      'ResumeAI analyzes uploaded PDF resumes using a TF-IDF vectorizer and XGBoost multi-class classifier to predict job categories across 22+ roles with 80.9%–88%+ accuracy and sub-second inference.',
    image: '/projects/resume-screening-ai.png',
    tech: ['Python', 'XGBoost', 'TF-IDF', 'NLP', 'PyPDF2', 'Streamlit'],
    links: {
      github: 'https://github.com/HarshPariya/Resume_Screening_AI',
      demo: 'https://resume-screening-ai-01.streamlit.app/',
    },
    metrics: [
      { label: 'Accuracy', value: '88%+' },
      { label: 'Categories', value: '22+ Roles' },
      { label: 'Speed', value: '< 1s' },
    ],
    featured: false,
    type: 'ml',
    caseStudy: {
      problem:
        'Manual resume screening across hundreds of applicants slows hiring pipelines. Built an instant NLP categorization engine.',
      dataset:
        '2,484 labeled resume PDFs across 22–24 job domains parsed via PyPDF2 and regex normalization.',
      architecture:
        'Two-stage TF-IDF + XGBoost multi-class pipeline deployed on Streamlit with live PDF upload and ranked category probabilities.',
      modelSelection:
        'XGBoost outperformed Logistic Regression and Random Forest on sparse high-dimensional resume term matrices.',
      training:
        'Stratified 80/20 split with GridSearchCV tuning over learning rate, max depth, and estimators.',
      evaluation: [
        { metric: 'Accuracy', value: '80.9% – 88%+' },
        { metric: 'Job Categories', value: '22+' },
        { metric: 'Inference', value: '< 1s' },
      ],
      results: 'Live Streamlit app classifying any uploaded PDF resume in sub-second latency.',
      learnings: [
        'Robust PDF extraction is just as critical as classifier tuning.',
        'Displaying top-k probability scores builds recruiter trust.',
      ],
    },
  },
  {
    slug: 'california-house-price',
    title: 'California House Price AI',
    category: 'Regression · Full-Stack ML',
    tagline:
      'End-to-end XGBoost regression pipeline achieving 85.03% R² score via FastAPI + Next.js UI.',
    description:
      'A full-stack regression application trained on 20,640 California census block groups achieving an 85.03% R² score. Users adjust block-group features and receive real-time XGBoost predictions alongside feature comparisons vs California averages.',
    image: '/projects/california-house-price.png',
    tech: ['Python', 'XGBoost', 'FastAPI', 'Next.js', 'Scikit-Learn', 'Vercel'],
    links: {
      github: 'https://github.com/HarshPariya/California-House-Price-Prediction',
      demo: 'https://california-house-price-prediction-xi.vercel.app/',
    },
    metrics: [
      { label: 'R² Score', value: '85.03%' },
      { label: 'Dataset', value: '20.6K rows' },
      { label: 'Backend', value: 'FastAPI' },
    ],
    featured: false,
    type: 'ml',
    caseStudy: {
      problem:
        'Turn a tabular housing regression notebook into an interactive, interpretable web app for non-technical users.',
      dataset: 'California Housing Dataset (20,640 census block-group observations).',
      architecture:
        'XGBoost regressor serialized behind a containerized FastAPI microservice, consumed by a Next.js UI with interactive comparison charts.',
      modelSelection:
        'XGBoost outperformed Linear Regression, Ridge, and Random Forest on RMSE and R² (85.03%).',
      training:
        'Log-income transform, spatial lat/lon feature engineering, and RandomizedSearchCV hyperparameter tuning.',
      evaluation: [
        { metric: 'R² Score', value: '85.03%' },
        { metric: 'Observations', value: '20,640' },
        { metric: 'Deployment', value: 'Vercel + FastAPI' },
      ],
      results: 'Real-time prediction web app live on Vercel with feature comparison charts.',
      learnings: [
        'Visualizing user inputs against dataset averages dramatically improves prediction clarity.',
      ],
    },
  },
  {
    slug: 'image-caption-generator',
    title: 'Image Caption Generator',
    category: 'Multimodal DL · CNN + LSTM',
    tagline:
      'Encoder-decoder architecture combining InceptionV3 CNN feature extraction with an LSTM RNN caption decoder.',
    description:
      'VisionCaption AI combines pre-trained InceptionV3 (CNN) 2048-dim visual feature extraction with an LSTM (RNN) sequence decoder trained on Flickr8k (~8.8K vocabulary) to generate natural-language image captions.',
    image: '/projects/image-caption-generator.png',
    tech: ['Python', 'TensorFlow', 'CNN (InceptionV3)', 'LSTM', 'Streamlit'],
    links: {
      github: 'https://github.com/HarshPariya/Image_Caption_Generator.git',
      demo: 'https://image-caption-generator-01.streamlit.app/',
    },
    metrics: [
      { label: 'Architecture', value: 'CNN + LSTM' },
      { label: 'Vocabulary', value: '~8.8K' },
      { label: 'Feature Dim', value: '2048' },
    ],
    featured: false,
    type: 'ml',
    caseStudy: {
      problem:
        'Generate coherent natural-language scene descriptions by fusing visual perception with autoregressive sequence modeling.',
      dataset: 'Flickr8k dataset (8,000 images paired with 5 human-annotated captions each).',
      architecture:
        'InceptionV3 CNN encoder producing 2048-d embeddings merged into an LSTM sequence decoder deployed via Streamlit.',
      modelSelection:
        'Transfer learning with InceptionV3 accelerated convergence while LSTM captured caption grammar.',
      training:
        'Categorical crossentropy sequence training with a custom ~8.8K word tokenizer.',
      evaluation: [
        { metric: 'Vocabulary Size', value: '~8.8K' },
        { metric: 'Feature Dim', value: '2048' },
        { metric: 'Deployment', value: 'Streamlit' },
      ],
      results: 'Interactive captioning web app accepting JPG/PNG uploads.',
      learnings: [
        'Pre-trained vision encoders drastically lower compute requirements for multimodal generation.',
      ],
    },
  },
  {
    slug: 'squidai',
    title: 'SquidAI',
    category: 'Generative AI · Developer Assistant',
    tagline:
      'Full-stack LLM coding assistant for automated code generation, syntax/logic debugging & technical Q&A.',
    description:
      'SquidAI is an AI-powered technical assistant helping developers generate, explain, and refactor code with dynamic context tracking across React and Node.js.',
    image: '/projects/squidai.png',
    tech: ['React', 'Node.js', 'Generative AI', 'REST API', 'Vercel'],
    links: {
      github: 'https://github.com/HarshPariya/SquidAI',
      demo: 'https://squid-ai-phi.vercel.app/',
    },
    metrics: [
      { label: 'Focus', value: 'Code & Debug' },
      { label: 'Stack', value: 'React + Node' },
      { label: 'Year', value: '2026' },
    ],
    featured: false,
    type: 'agentic',
    caseStudy: {
      problem:
        'Developers spend substantial time writing boilerplate and tracing subtle logic bugs.',
      dataset: 'Structured prompt templates and multi-turn developer context sessions.',
      architecture: 'React frontend communicating with a Node.js AI prompt orchestration backend.',
      modelSelection: 'Evaluated low-latency code-capable LLMs for syntax accuracy and responsiveness.',
      training: 'Iterative system-prompt tuning for debugging clarity and refactoring precision.',
      evaluation: [
        { metric: 'Use Cases', value: 'Codegen + Debug' },
        { metric: 'Stack', value: 'React + Node' },
        { metric: 'Hosting', value: 'Vercel' },
      ],
      results: 'Live developer AI assistant deployed on Vercel.',
      learnings: ['Tightly scoped system instructions keep coding outputs clean and actionable.'],
    },
  },
  {
    slug: 'folio-harsh-dev',
    title: 'Folio Harsh Dev (v2)',
    category: 'Full-Stack · Frontend Engineering',
    tagline:
      'Developer portfolio built with Next.js, TypeScript & Framer Motion with live GitHub integration.',
    description:
      'A custom developer portfolio built with Next.js, TypeScript, and Framer Motion featuring scroll-triggered animations, dynamic project showcases, and GitHub stats integration.',
    image: '/projects/folio-harsh-dev.png',
    tech: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Vercel'],
    links: {
      github: 'https://github.com/HarshPariya/harsh-portfolio',
      demo: 'https://folioharshdev.vercel.app/',
    },
    metrics: [
      { label: 'Sections', value: '10+' },
      { label: 'Motion', value: 'Framer' },
      { label: 'Year', value: '2026' },
    ],
    featured: false,
    type: 'dev',
    caseStudy: {
      problem: 'Create a distinctive, responsive developer portfolio with integrated coding stats.',
      dataset: 'Structured project metadata, experience timeline, and GitHub activity.',
      architecture: 'Next.js App Router + TypeScript + Framer Motion.',
      modelSelection: 'Component-driven design token architecture.',
      training: 'Iterative responsive testing across mobile, tablet, and desktop breakpoints.',
      evaluation: [
        { metric: 'Sections', value: '10+' },
        { metric: 'Hosting', value: 'Vercel' },
      ],
      results: 'Live production portfolio deployed on Vercel.',
      learnings: ['Design systems keep multi-section interfaces cohesive.'],
    },
  },
  {
    slug: 'campus-navigation',
    title: 'Campus Navigation System',
    category: 'Full-Stack · Web Application',
    tagline: 'Mobile-first interactive campus building finder and route navigator.',
    description:
      'An interactive campus navigation web app letting students and visitors search buildings, inspect coordinates, and trace campus routes on mobile and desktop.',
    image: '/projects/campus-navigation.png',
    tech: ['React', 'TypeScript', 'Maps API', 'Tailwind CSS', 'Backend'],
    links: {
      github: 'https://github.com/HarshPariya/Campus_Navigation_Frontend',
      demo: 'https://campus-navigation-sigma.vercel.app/',
    },
    metrics: [
      { label: 'Maps', value: 'Interactive' },
      { label: 'UX', value: 'Mobile-First' },
      { label: 'Year', value: '2025' },
    ],
    featured: false,
    type: 'dev',
    caseStudy: {
      problem: 'New students and visitors struggle to locate buildings and paths across large campuses.',
      dataset: 'Structured campus coordinates, building metadata, and route nodes.',
      architecture: 'React + TypeScript map interface backed by structured location APIs.',
      modelSelection: 'Mobile-first responsive layout optimized for on-foot campus usage.',
      training: 'Iterative search & map route usability testing.',
      evaluation: [{ metric: 'Deployment', value: 'Vercel' }],
      results: 'Live mobile-first campus wayfinding web app.',
      learnings: ['TypeScript prevents coordinate and route-state regressions.'],
    },
  },
  {
    slug: 'travelgo',
    title: 'TravelGo',
    category: 'Frontend · Conversion UI',
    tagline: 'Responsive travel agency platform showcasing destinations and curated packages.',
    description:
      'TravelGo is a responsive travel agency web application showcasing destinations, travel packages, and conversion-focused CTAs with clean Tailwind CSS layouts.',
    image: '/projects/travelgo.png',
    tech: ['React', 'Tailwind CSS', 'Responsive UI', 'Netlify'],
    links: {
      github: 'https://github.com/HarshPariya/Travel-GO-Frontend',
      demo: 'https://travelgo-by-hp01.netlify.app/',
    },
    metrics: [
      { label: 'Layout', value: 'Responsive' },
      { label: 'Stack', value: 'React' },
      { label: 'Year', value: '2025' },
    ],
    featured: false,
    type: 'dev',
    caseStudy: {
      problem: 'Replace cluttered travel agency pages with clear hierarchy and conversion flows.',
      dataset: 'Modular destination, pricing, and package catalogs.',
      architecture: 'Single-page React application styled with Tailwind CSS.',
      modelSelection: 'Section-driven component architecture.',
      training: 'Responsive verification across mobile, tablet, and desktop viewports.',
      evaluation: [{ metric: 'Deployment', value: 'Netlify' }],
      results: 'Polished travel landing page live on Netlify.',
      learnings: ['Strong visual hierarchy drives higher clarity than dense widgets.'],
    },
  },
  {
    slug: 'quiz-app',
    title: 'Interactive Quiz App',
    category: 'Frontend · Interactive State',
    tagline: 'Real-time multiple-choice quiz engine with instant feedback and score tracking.',
    description:
      'An interactive quiz web application featuring instant answer feedback, live score progression, and a responsive mobile-first UI.',
    image: '/projects/quiz-app.png',
    tech: ['React', 'JavaScript', 'CSS', 'Netlify'],
    links: {
      github: 'https://github.com/HarshPariya/Quiz-App-Frontend',
      demo: 'https://quiz-app-by-harsh.netlify.app/',
    },
    metrics: [
      { label: 'Feedback', value: 'Instant' },
      { label: 'UI', value: 'Mobile-First' },
      { label: 'Year', value: '2024' },
    ],
    featured: false,
    type: 'dev',
    caseStudy: {
      problem: 'Deliver an engaging, instant-feedback quiz loop optimized for mobile browsers.',
      dataset: 'Structured multi-choice question banks and score metadata.',
      architecture: 'Modular React quiz state machine.',
      modelSelection: 'Clean component separation between quiz logic and rendering.',
      training: 'Tested state transitions and mobile touch targets.',
      evaluation: [{ metric: 'Deployment', value: 'Netlify' }],
      results: 'Live quiz web app on Netlify.',
      learnings: ['Decoupling quiz state from view components makes scaling question types effortless.'],
    },
  },
  {
    slug: 'portfolio-nextjs',
    title: 'Portfolio v1 (Next.js)',
    category: 'Frontend · Next.js',
    tagline: 'Responsive dark-space developer portfolio with animated hero and project showcase.',
    description:
      'First-generation Next.js developer portfolio featuring a dark-space aesthetic, smooth section navigation, and dynamic project showcase.',
    image: '/projects/portfolio-nextjs.png',
    tech: ['Next.js', 'React', 'CSS', 'Netlify'],
    links: {
      github: 'https://github.com/HarshPariya/Portfolio_NextJs',
      demo: 'https://portfolio-by-harshp.netlify.app/',
    },
    metrics: [
      { label: 'Framework', value: 'Next.js' },
      { label: 'Theme', value: 'Dark Space' },
      { label: 'Year', value: '2025' },
    ],
    featured: false,
    type: 'dev',
    caseStudy: {
      problem: 'Build a fast, custom-themed portfolio rather than using a generic template.',
      dataset: 'Static structured project and bio content.',
      architecture: 'Next.js App Router with modular sections.',
      modelSelection: 'Next.js for SEO and responsive navigation.',
      training: 'Iterative UI refinement and layout polish.',
      evaluation: [{ metric: 'Deployment', value: 'Netlify' }],
      results: 'Live first-generation portfolio on Netlify.',
      learnings: ['Consistent design tokens elevate portfolio credibility.'],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Offer Letters & Certifications                                      */
/* ------------------------------------------------------------------ */

export interface OfferLetter {
  title: string;
  company: string;
  date: string;
  url: string;
}

export const offerLetters: OfferLetter[] = [
  {
    title: 'Artificial Intelligence Intern',
    company: 'Codec Technologies India',
    date: 'July 2026',
    url: '/offers/AI_OFFER%20LETTER.pdf',
  },
  {
    title: 'Python Developer Intern',
    company: 'Codec Technologies India',
    date: 'July 2026',
    url: '/offers/PYTHON_OFFER%20LETTER.pdf',
  },
  {
    title: 'Machine Learning Intern',
    company: 'SYNTECXHUB',
    date: 'July 2026',
    url: '/offers/ML_OFFER%20LETTER.pdf',
  },
  {
    title: 'Full-Stack Development Intern',
    company: 'Codveda Technologies',
    date: 'December 2025',
    url: '/offers/FSD_OFFER%20LETTER.pdf',
  },
];

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  url: string;
  verified: boolean;
}

export const certifications: Certification[] = [
  {
    title: 'Machine Learning Terminology and Process',
    issuer: 'AWS Training & Certification',
    year: '2026',
    url: 'https://www.linkedin.com/posts/harsh-pariya_aws-awstraining-machinelearning-ugcPost-7482051472449306624-SBfM/',
    verified: true,
  },
  {
    title: 'Planning a Machine Learning Project',
    issuer: 'AWS Training & Certification',
    year: '2026',
    url: 'https://www.linkedin.com/posts/harsh-pariya_aws-awstraining-machinelearning-ugcPost-7482051472449306624-SBfM/',
    verified: true,
  },
  {
    title: 'AI Tools & ChatGPT Workshop',
    issuer: 'Be10x',
    year: '2025',
    url: 'https://www.linkedin.com/posts/harsh-pariya_learning-ai-professionalgrowth-activity-7408434618485366784-xMev',
    verified: true,
  },
  {
    title: 'Cloud DevOps Roadmap for 2026',
    issuer: 'GUVI × HCL',
    year: '2025',
    url: 'https://www.linkedin.com/posts/harsh-pariya_clouddevops-upskilling-careergrowth-activity-7413864822045466624-zOal',
    verified: true,
  },
  {
    title: 'Generative AI with Large Language Models',
    issuer: 'DeepLearning.AI & AWS',
    year: 'Specialization',
    url: siteConfig.links.linkedin,
    verified: false,
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI',
    year: 'Specialization',
    url: siteConfig.links.linkedin,
    verified: false,
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials & Recruiter FAQs                                       */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Harsh builds things end to end. He doesn't just run experiments in notebooks — he gets the model into a UI and deploys it. That kind of follow-through is rare at this stage.",
    name: 'Dr. Pawan Shah',
    title: 'Faculty Mentor',
    initials: 'PS',
  },
  {
    quote:
      'Solid Python and ML chops, and he actually reads the papers before building. We worked together on a hackathon project and he kept things grounded in real engineering.',
    name: 'Dev Naik',
    title: 'Hackathon Teammate',
    initials: 'DN',
  },
];

export const recruiterFaqs: [string, string][] = [
  [
    'What AI/ML roles and internships are you currently targeting?',
    'I am actively looking for AI/ML Engineer, Agentic AI / GenAI Engineer, Applied ML, and Data Science Internships as well as full-time / pre-placement opportunities (remote or on-site).',
  ],
  [
    'What production experience do you have from your internships?',
    'At Codage Habitation (Agentic AI Intern), I architect Python + LangGraph state machines, MCP tool servers, HITL rails, and Redis-cached RAG pipelines (-45% latency, 0.65 similarity gate). At Codec Technologies India (AI Intern), I trained 90%+ accuracy XGBoost/SVM/RF classifiers and containerized FastAPI + Docker endpoints.',
  ],
  [
    'Are your deployed projects and benchmarks verifiable?',
    'Yes. All 17+ projects include public GitHub repositories, live Vercel or Streamlit deployments, architectural case studies, and interactive testing demos right inside the ML Studio on this site.',
  ],
  [
    'What is your primary AI/ML and engineering stack?',
    'Python, LangGraph, LangChain, Model Context Protocol (MCP), PyTorch, TensorFlow, Scikit-Learn, XGBoost, SHAP, FastAPI (REST + SSE), Docker, Redis, MongoDB Atlas Vector Search, Qdrant, Next.js 15, and TypeScript.',
  ],
  [
    'What is your academic standing and availability?',
    'I am pursuing a B.Tech in Computer Science & Engineering at Rai University, Ahmedabad (2024–2028) with an 8.98 / 10 CGPA, 200+ solved DSA problems, and 1,900+ GitHub contributions. I am available immediately for internships and flexible remote/on-site collaborations.',
  ],
];

/* ------------------------------------------------------------------ */
/* Contact Channels                                                    */
/* ------------------------------------------------------------------ */

export const contactChannels = [
  {
    label: 'Email',
    value: 'harshpariya195@gmail.com',
    href: 'mailto:harshpariya195@gmail.com',
    key: 'mail',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/harsh-pariya',
    href: 'https://linkedin.com/in/harsh-pariya',
    key: 'linkedin',
  },
  {
    label: 'GitHub',
    value: 'github.com/HarshPariya',
    href: 'https://github.com/HarshPariya',
    key: 'github',
  },
  {
    label: 'Kaggle',
    value: 'kaggle.com/harshpariya',
    href: 'https://www.kaggle.com/harshpariya',
    key: 'kaggle',
  },
  {
    label: 'Hugging Face',
    value: 'huggingface.co/HarshPariya',
    href: 'https://huggingface.co/HarshPariya',
    key: 'hf',
  },
  {
    label: 'X / Twitter',
    value: '@harshpariya_01',
    href: 'https://x.com/harshpariya_01',
    key: 'twitter',
  },
  {
    label: 'Phone',
    value: '+91 96019 86209',
    href: 'tel:+919601986209',
    key: 'phone',
  },
] as const;

export const iconMap: Record<string, LucideIcon> = {
  Bot,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  LineChart,
  MessageSquare,
  Sparkles,
  Terminal,
  Workflow,
};
