import type { StaticImageData } from "next/image"
import ryde from "@/assets/ryde-trace.webp"
import regex from "@/assets/regex-comparison.webp"

export interface Project {
  slug: string
  name: string
  date: string
  oneLiner: string
  result: { value: string; label: string }
  hardPart: string
  repo: string
  stack: string[]
  credit?: string
  image?: { src: StaticImageData; alt: string }
  sections: { heading: string; body: string[]; list?: string[] }[]
  post?: string
}

export const projects: Project[] = [
  {
    slug: "regex-llama-1b",
    name: "regex-llama-1b",
    date: "May 2026",
    oneLiner: "A 1B model fine-tuned on a laptop to turn English descriptions into regular expressions.",
    result: { value: "50.2%", label: "pass rate on its own test distribution, against 33.9% for GPT-OSS-120B" },
    hardPart: "The hard part was an evaluation that could be trusted. A regex that compiles is often still wrong.",
    repo: "https://github.com/suryaansh2002/regex-llama-1b",
    stack: ["Llama 3.2 1B", "LoRA", "MLX", "Python"],
    image: {
      src: regex,
      alt: "Bar chart of functional pass rate: fine-tuned 1B 50.2%, GPT-OSS 120B 33.9%, Qwen3 32B 24.7%, Llama 3.3 70B 22.4%, Llama 3.1 8B 13.3%, untrained 1B 6.4%",
    },
    post: "regex-llama-1b",
    sections: [
      {
        heading: "The question",
        body: [
          "Can a very small model beat much larger ones if the task is narrow enough? I picked English to regex because an answer can be tested by running it.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "I trained a LoRA adapter on Llama 3.2 1B with Apple's MLX. Training took about 13.5 minutes on an M3 MacBook Pro with 16 GB of memory.",
          "Each prediction is run against real strings. It passes only if it matches every string it should and rejects every string it shouldn't.",
        ],
      },
      {
        heading: "Result",
        body: [
          "On 566 held-out examples, the fine-tuned model passed 50.2%. The same model scored 6.4% before training. GPT-OSS-120B, the best of the larger models I tested, passed 33.9%.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "The win holds only for the kind of descriptions it was trained on. It fails on things the larger models handle easily:",
        ],
        list: [
          "Email addresses and general phone number formats.",
          "Negation. I had removed those examples from training, so it never learned it.",
          "Counting, such as “five or more”.",
        ],
      },
    ],
  },
  {
    slug: "ryde-resolve",
    name: "RydeResolve",
    date: "October 2026",
    oneLiner: "Settles ride-hailing disputes as a hearing: one AI argues for the rider, one for the driver, and a third judges.",
    result: { value: "22 / 22", label: "labelled test cases handled correctly, including the nine meant for a person" },
    hardPart: "The hard part was deciding what the AI may not do. Plain code sets the fees and sends risky cases to a person.",
    repo: "https://github.com/suryaansh2002/ryde-resolve",
    stack: ["Pydantic AI", "FastAPI", "PostgreSQL", "React"],
    credit: "Built with Shivansh Srivastava for the Tencent Cloud hackathon.",
    image: { src: ryde, alt: "The RydeResolve trace view, showing one dispute as a sequence of hearing steps from complaint to judgment" },
    sections: [
      {
        heading: "The problem",
        body: [
          "A rider says the driver took a detour. The driver says the road was closed. Someone has to look at the evidence and decide, and explain why. RydeResolve does this for route deviations, no-show charges and cleaning fees.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "One agent collects the evidence into a single case file. Two advocates argue from that same file, one for each side. A judge then rules without seeing the original complaint.",
          "Every claim has to cite a piece of evidence that exists. Claims that don't are removed before the judge reads them.",
        ],
      },
      {
        heading: "What stays out of the model's hands",
        body: ["Ordinary code surrounds the agents and has the final say:"],
        list: [
          "Safety reports always go to a person.",
          "So do low-confidence rulings, large fees and people who file often.",
          "Refund amounts come from policy, never from the model.",
        ],
      },
      {
        heading: "Result",
        body: [
          "All 22 labelled cases matched the expected outcome, remedy and amount. Nine of them went to a person, as intended. A fully argued case costs about US$0.012 in model calls and takes a median of 202 seconds.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "The trips and people are synthetic, and 22 cases is a small set. It shows that the pipeline follows its own rules, which isn't the same as being ready for real disputes.",
        ],
      },
    ],
  },
  {
    slug: "ai-digest",
    name: "AI Digest",
    date: "2026, running daily",
    oneLiner: "Reads 32 AI news sources each day and sends me the few items worth my time.",
    result: { value: "$0", label: "a day to run, using three free model providers with automatic fallback" },
    hardPart: "The hard part was ranking. Scoring everything in one go made almost every item look important.",
    repo: "https://github.com/suryaansh2002/ai-news-digest",
    stack: ["FastAPI", "MongoDB", "LLM ranking", "Telegram"],
    sections: [
      {
        heading: "The problem",
        body: [
          "Most AI news doesn't change what I would build. I wanted something that reads all of it and is strict about what gets through.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "It gathers from research labs, arXiv, Hacker News and the trade press, then scores every item on one question: how much does this change what an engineer should build?",
          "It merges duplicates, limits how much any one source can contribute, writes a short brief for each item, and sends the result to Telegram at 7 am. I can then ask it questions about anything in the archive.",
        ],
      },
      {
        heading: "What I learned",
        body: ["Three changes made the biggest difference:"],
        list: [
          "Scoring in batches of 20. One large request pushed scores towards 100.",
          "Marking items as sent only after delivery succeeds, so a failed send never loses a story.",
          "Moving to the next provider after a failure. Retrying the same one usually fails again.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "It doesn't learn from what I read. Nothing records whether an item was useful, so the ranking only improves when I change it.",
        ],
      },
    ],
  },
]

export const earlierProjects = [
  {
    name: "AI Task Manager",
    line: "Manage tasks by REST, by chatting with an agent, or from any MCP client.",
    url: "https://github.com/suryaansh2002/ai-task-manager",
  },
  {
    name: "Gmail RAG",
    line: "Ask questions of your own inbox, with a local model.",
    url: "https://github.com/suryaansh2002/gmail-rag",
  },
  {
    name: "Document and video Q&A",
    line: "Chat with PDFs and YouTube videos.",
    url: "https://github.com/suryaansh2002/multi-doc-chat-rag",
  },
  {
    name: "Realtime meeting summarizer",
    line: "Chrome extension that transcribes and summarises a live meeting. Team project.",
    url: "https://github.com/suryaansh2002/realtime-meeting-summarizer",
  },
  {
    name: "Distributed maze game",
    line: "Multiplayer Java game that keeps going when its server crashes. Team project.",
    url: "https://github.com/suryaansh2002/distributed-maze-game",
  },
]
