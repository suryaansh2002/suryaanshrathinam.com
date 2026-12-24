import type { StaticImageData } from "next/image"
import stengg from "@/assets/logo-stengg.webp"
import thout from "@/assets/logo-thout.webp"
import datalens from "@/assets/logo-datalensai.webp"
import aidf from "@/assets/logo-aidf.webp"
import moneyflo from "@/assets/logo-moneyflo.webp"
import ridecell from "@/assets/logo-ridecell.webp"
import kaiziq from "@/assets/logo-kaiziq.webp"
import nus from "@/assets/logo-nus.webp"
import manipal from "@/assets/logo-manipal.webp"

/**
 * Single source of truth for the facts on this site. Change a title, date or
 * link here and nowhere else.
 */
export const site = {
  url: "https://www.suryaanshrathinam.com",
  name: "Suryaansh Rathinam",
  title: "Suryaansh Rathinam — Senior AI Engineer in Singapore",
  description:
    "Senior AI Engineer in Singapore working on agents and LLM infrastructure: serving, guardrails and evals.",
  email: "suryaansh2002@gmail.com",
  github: "https://github.com/suryaansh2002",
  linkedin: "https://www.linkedin.com/in/suryaanshrathinam/",
  calendar: "https://calendly.com/suryaansh2002/connect-with-suryaansh",
  resume: "/SuryaanshRathinam_Resume.pdf",
}

export interface Role {
  company: string
  url?: string
  logo?: StaticImageData
  title: string
  type?: string
  dates: string
  summary?: string
  points?: string[]
  stack?: string[]
}

export const roles: Role[] = [
  {
    company: "ST Engineering",
    url: "https://www.stengg.com/",
    logo: stengg,
    title: "Senior AI Engineer, R&D",
    dates: "May 2026 – Present",
    points: [
      "Guardrails that keep production AI systems safe and predictable, and the evaluation behind them.",
      "Generative UI: letting an AI system build the interface a task needs, within limits a product can rely on.",
      "Platform work on how models are served to the teams that build on them.",
    ],
  },
  {
    company: "ThoutAI",
    url: "https://thout.ai/",
    logo: thout,
    title: "AI Engineer",
    dates: "Aug 2025 – Apr 2026",
    summary: "A meeting intelligence platform that turns conversations into follow-up work.",
    points: [
      "Designed the backend services that capture, transcribe and analyse meetings in real time.",
      "Built the agents that pull out action items, write summaries and start the workflows that follow.",
      "Built the interface where people read and act on what the agents produce.",
    ],
    stack: ["Python", "FastAPI", "Node.js", "PostgreSQL", "Redis", "LangChain", "AWS"],
  },
  {
    company: "Datalens AI",
    url: "https://datalensai.com/",
    logo: datalens,
    title: "AI Developer",
    dates: "May 2025 – Jul 2025",
    summary: "Speech and natural-language query tools for enterprise data.",
    points: [
      "Built a pipeline that separates speakers and transcribes customer service calls, and fine-tuned Whisper on labelled call audio.",
      "Built a natural-language-to-SQL tool end to end: read the schema, write the query, run it, format the answer.",
    ],
    stack: ["Whisper", "PyTorch", "FastAPI", "PostgreSQL"],
  },
  {
    company: "Asian Institute of Digital Finance, NUS",
    url: "https://www.aidf.nus.edu.sg/",
    logo: aidf,
    title: "Full Stack Developer",
    type: "Part-time",
    dates: "Oct 2024 – Jun 2025",
    summary: "Credit risk tools, built alongside my Masters.",
    points: [
      "Built and launched a platform that generates credit risk assessment reports analysts used to put together by hand.",
      "Built a GPT-4 research tool that answers analysts' credit questions on demand.",
    ],
    stack: ["Django", "Next.js", "PostgreSQL", "AWS"],
  },
  {
    company: "Moneyflo",
    logo: moneyflo,
    title: "Full Stack Developer",
    dates: "Mar 2023 – Jul 2024",
    summary: "Profitability analytics for e-commerce businesses.",
    points: [
      "Added a GPT-4o assistant to the client dashboard. Time spent in the product rose 25%.",
      "Built the REST APIs and data processing behind the dashboard.",
    ],
    stack: ["FastAPI", "NestJS", "Next.js", "AWS"],
  },
]

/** Shown as one-liners under "Earlier". */
export const earlierRoles: Role[] = [
  {
    company: "IIT Kharagpur, Medical Imaging & Theragnostic Lab",
    title: "Research Intern",
    dates: "Jun – Aug 2023",
    summary: "Kidney segmentation in ultrasound images with a fine-tuned U-Net.",
  },
  {
    company: "Ridecell",
    url: "https://ridecell.com/",
    logo: ridecell,
    title: "QA Automation Engineering Intern",
    dates: "May – Aug 2022",
    summary: "Automated API and mobile app tests, run in CI.",
  },
  {
    company: "KaizIQ",
    url: "https://kaiziq.io/",
    logo: kaiziq,
    title: "Software Engineering Intern",
    dates: "Apr – Jul 2022",
    summary: "Full-stack features for a software delivery tool.",
  },
]

export const skills = [
  {
    name: "LLM systems",
    items: ["Agents", "MCP", "RAG", "LoRA fine-tuning", "Evals", "Guardrails", "Pydantic AI", "Whisper"],
  },
  {
    name: "Serving and infrastructure",
    items: ["FastAPI", "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS"],
  },
  { name: "Languages and frontend", items: ["Python", "TypeScript", "Java", "Next.js"] },
]

export const publications = [
  {
    title: "Exploring IoT-Blockchain Integration in Agriculture: An Experimental Study",
    venue: "IEEE Access",
    year: "2023",
    url: "https://ieeexplore.ieee.org/document/10323331",
  },
  {
    title:
      "Survey of the use of AI models and techniques in the analysis and prediction of neuro-degenerative diseases",
    venue: "Journal of Physics: Conference Series (IOP)",
    year: "2023",
    url: "https://iopscience.iop.org/article/10.1088/1742-6596/2571/1/012022",
  },
  {
    title: "Analysis and Comparison of Different Frontend Frameworks",
    venue: "Springer CCIS, vol. 1804",
    year: "2022",
    url: "https://link.springer.com/chapter/10.1007/978-981-99-2264-2_19",
  },
]

export const education = [
  {
    school: "National University of Singapore",
    logo: nus,
    degree: "Master of Computing, Artificial Intelligence",
    dates: "Aug 2024 – Dec 2025",
    grade: "GPA 4.63 / 5",
    note: "Teaching assistant for Cloud Computing (CS5224) and Software Engineering (CS3219). Courses included Neural Networks and Deep Learning, Distributed Systems, Uncertainty Modelling in AI, and AI Planning and Decision Making.",
  },
  {
    school: "Manipal Institute of Technology",
    logo: manipal,
    degree: "B.Tech, Computer Science",
    dates: "Sep 2020 – Jul 2024",
    grade: "GPA 9.47 / 10",
  },
]
