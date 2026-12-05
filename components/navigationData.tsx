import React from 'react';
import {
  Bot,
  Brain,
  Code2,
  Cpu,
  Database,
  FileCheck,
  FileText,
  GitBranch,
  GraduationCap,
  Layers,
  LineChart,
  Mail,
  Network,
  ShieldCheck,
  Sparkles,
  Terminal,
  User,
  Workflow,
} from 'lucide-react';
import { siteConfig } from '@/lib/site';

export interface NavLinkItem {
  label: string;
  href: string;
  mega?: boolean;
  subtitle: string;
}

export const navLinks: NavLinkItem[] = [
  {
    label: 'Capabilities',
    href: '/#capabilities',
    mega: true,
    subtitle: 'Agentic AI, RAG, ML & Full-Stack engineering',
  },
  {
    label: 'Projects',
    href: '/projects',
    mega: true,
    subtitle: '17+ deployed AI/ML, Agentic & web systems',
  },
  {
    label: 'ML Studio',
    href: '/playground',
    mega: true,
    subtitle: 'Interactive inference, ROC metrics & tech graph',
  },
  {
    label: 'Credentials',
    href: '/experience',
    mega: true,
    subtitle: 'Internships, 4 offer letters & certifications',
  },
  {
    label: 'About',
    href: '/about',
    mega: true,
    subtitle: 'Background, 8.98 CGPA & engineering mindset',
  },
  {
    label: 'Contact',
    href: '/contact',
    subtitle: 'Reach out for internships & AI/ML roles',
  },
];

export type Destination = {
  title: string;
  desc: string;
  href: string;
  icon: React.ReactNode;
};

export type NavigationGroup = {
  featured: { title: string; desc: string; href: string };
  items: Destination[];
};

export const megaMenuData: Record<string, NavigationGroup> = {
  Capabilities: {
    featured: {
      title: 'Agentic AI & Production ML Systems',
      desc: 'From LangGraph state machines and MCP tool execution to TensorFlow CNNs and XGBoost decision engines.',
      href: '/#capabilities',
    },
    items: [
      {
        title: 'Multi-Agent Orchestration',
        desc: 'LangGraph state machines & dynamic routing.',
        icon: <Bot size={16} />,
        href: '/#capabilities',
      },
      {
        title: 'RAG & GraphRAG Systems',
        desc: '0.65 relevance gates, RRF & vector caching.',
        icon: <Database size={16} />,
        href: '/#capabilities',
      },
      {
        title: 'Model Context Protocol',
        desc: 'Safe autonomous tool calling & HITL rails.',
        icon: <Workflow size={16} />,
        href: '/projects/agentflow-ai',
      },
      {
        title: 'Machine Learning & XAI',
        desc: 'XGBoost, SVM & SHAP TreeExplainer pipelines.',
        icon: <Brain size={16} />,
        href: '/projects/telco-churn-retention',
      },
      {
        title: 'Deep Learning & Vision',
        desc: 'Custom TensorFlow CNNs & CNN+LSTM decoders.',
        icon: <Cpu size={16} />,
        href: '/projects/brain-tumor-detection',
      },
      {
        title: 'Full-Stack AI Deployment',
        desc: 'FastAPI SSE, Docker & Next.js 15 platforms.',
        icon: <Code2 size={16} />,
        href: '/projects/aegiscode',
      },
    ],
  },
  Projects: {
    featured: {
      title: 'Explore All 17+ Deployed Projects',
      desc: 'Live web endpoints, source repositories, evaluation metrics, and full architectural case studies.',
      href: '/projects',
    },
    items: [
      {
        title: 'Agentic AI & GenAI (6)',
        desc: 'AegisCode, LeadFlow AI, Git Agent, Agentflow-AI.',
        icon: <Bot size={16} />,
        href: '/projects?tab=agentic',
      },
      {
        title: 'Machine Learning & DL (6)',
        desc: 'Telco Churn XAI, Brain Tumor CNN, Fake News SVM.',
        icon: <Brain size={16} />,
        href: '/projects?tab=ml',
      },
      {
        title: 'Development Builds (5)',
        desc: 'Full-stack React, Next.js & TypeScript platforms.',
        icon: <Code2 size={16} />,
        href: '/projects?tab=dev',
      },
      {
        title: 'AegisCode SWE Platform',
        desc: '6-agent autonomous coder with Docker sandboxes.',
        icon: <ShieldCheck size={16} />,
        href: '/projects/aegiscode',
      },
      {
        title: 'Telco Churn Retention AI',
        desc: '0.84 ROC-AUC, 93.85% recall & >85% savings.',
        icon: <LineChart size={16} />,
        href: '/projects/telco-churn-retention',
      },
      {
        title: 'GitHub Open Source',
        desc: '1,900+ contributions across 36+ repositories.',
        icon: <GitBranch size={16} />,
        href: siteConfig.links.github,
      },
    ],
  },
  'ML Studio': {
    featured: {
      title: 'Live Interactive AI/ML Studio',
      desc: 'Test trained NLP and CNN pipelines live, inspect ROC curves, and explore my interconnected stack graph.',
      href: '/playground',
    },
    items: [
      {
        title: 'Live Model Playground',
        desc: 'Try Fake News SVM, Resume XGBoost & Brain CNN.',
        icon: <Terminal size={16} />,
        href: '/playground#live-models',
      },
      {
        title: 'ROC & Evaluation Metrics',
        desc: 'Accuracy, precision, recall, F1 & AUC profiles.',
        icon: <LineChart size={16} />,
        href: '/playground#metrics',
      },
      {
        title: 'Tech Stack Graph',
        desc: 'Interactive architecture & tool connection map.',
        icon: <Network size={16} />,
        href: '/playground#tech-graph',
      },
      {
        title: 'AI Production Lifecycle',
        desc: '6-stage orbital walkthrough from data to deploy.',
        icon: <Layers size={16} />,
        href: '/#ai-lifecycle',
      },
      {
        title: 'Skill Radar Matrix',
        desc: 'Competency profile across ML, DL, GenAI & Ops.',
        icon: <Sparkles size={16} />,
        href: '/#toolkit',
      },
      {
        title: 'All Live Demos',
        desc: 'Vercel & Streamlit production deployments.',
        icon: <Code2 size={16} />,
        href: '/projects',
      },
    ],
  },
  Credentials: {
    featured: {
      title: 'Download Resume (2-Page PDF)',
      desc: 'Full technical summary: Agentic AI Intern, AI Intern, B.Tech CSE (8.98 CGPA), 17+ projects & skills.',
      href: siteConfig.resumeUrl,
    },
    items: [
      {
        title: 'Internship Experience',
        desc: 'Codage Habitation (Agentic AI) & Codec Tech (AI).',
        icon: <Cpu size={16} />,
        href: '/experience#internships',
      },
      {
        title: 'Verified Offer Letters (4)',
        desc: 'Codec Technologies, SYNTECXHUB & Codveda PDFs.',
        icon: <FileCheck size={16} />,
        href: '/experience#offers',
      },
      {
        title: 'Certifications & Training',
        desc: 'AWS ML, DeepLearning.AI, Be10x & GUVI × HCL.',
        icon: <Sparkles size={16} />,
        href: '/experience#certifications',
      },
      {
        title: 'Education & Coursework',
        desc: 'B.Tech CSE · Rai University · 8.98/10 CGPA.',
        icon: <GraduationCap size={16} />,
        href: '/about#education',
      },
      {
        title: 'Resume PDF',
        desc: 'View or download Harsh-Pariya-Resume.pdf.',
        icon: <FileText size={16} />,
        href: siteConfig.resumeUrl,
      },
      {
        title: 'LinkedIn Profile',
        desc: 'Verified certifications, posts & endorsements.',
        icon: <User size={16} />,
        href: siteConfig.links.linkedin,
      },
    ],
  },
  About: {
    featured: {
      title: 'About Harsh Pariya',
      desc: 'CS undergraduate and AI/ML builder turning research concepts into deployed, production-ready systems.',
      href: '/about',
    },
    items: [
      {
        title: 'Story & Career Goal',
        desc: 'From curiosity to autonomous Agentic AI systems.',
        icon: <User size={16} />,
        href: '/about',
      },
      {
        title: 'Timeline & Milestones',
        desc: '2024–2026 academic, internship & project path.',
        icon: <GraduationCap size={16} />,
        href: '/about#journey',
      },
      {
        title: 'GitHub Activity',
        desc: '1,900+ contributions & 200+ DSA problems.',
        icon: <GitBranch size={16} />,
        href: siteConfig.links.github,
      },
      {
        title: 'Recommendations',
        desc: 'Feedback from faculty mentor & teammates.',
        icon: <Sparkles size={16} />,
        href: '/#testimonials',
      },
      {
        title: 'Contact & Hire Me',
        desc: 'Direct email, LinkedIn & inquiry form.',
        icon: <Mail size={16} />,
        href: '/contact',
      },
      {
        title: 'Download Resume',
        desc: 'ATS-friendly PDF ready for hiring teams.',
        icon: <FileText size={16} />,
        href: siteConfig.resumeUrl,
      },
    ],
  },
};

export const introductions: Record<string, { title: string; desc: string }> = {
  Capabilities: {
    title: 'Production AI. Built end to end.',
    desc: 'From multi-agent LangGraph architectures to calibrated ML classifiers and fast web UIs.',
  },
  Projects: {
    title: 'Real systems. Live deployments.',
    desc: 'Explore 17+ verified AI/ML, Agentic AI, and full-stack projects with source code and metrics.',
  },
  'ML Studio': {
    title: 'Test the models yourself.',
    desc: 'Interactive model inference demos, ROC/AUC evaluation profiles, and tech stack topology.',
  },
  Credentials: {
    title: 'Verified industry & academic proof.',
    desc: 'Two hands-on AI internships, four offer letters, AWS certifications, and an 8.98 CGPA.',
  },
  About: {
    title: 'Builder-first AI engineering.',
    desc: 'Dedicated to systems that work reliably in production, not just in isolated notebooks.',
  },
};
