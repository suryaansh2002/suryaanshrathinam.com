export type Block =
  | { type: "p" | "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "code"; text: string }

export interface Post {
  slug: string
  title: string
  description: string
  /** ISO date */
  date: string
  repo?: string
  blocks: Block[]
}

export const posts: Post[] = [
  {
    slug: "regex-llama-1b",
    title: "A 1B model beat a 120B model at regex. Here is where it fails.",
    description:
      "I fine-tuned Llama 3.2 1B on a laptop to write regular expressions. What it won, and what the win does not mean.",
    date: "2026-12-25",
    repo: "https://github.com/suryaansh2002/regex-llama-1b",
    blocks: [
      { type: "p", text: "I fine-tuned a 1B model to turn English descriptions into regular expressions. Training took about 13.5 minutes on a MacBook. On the test set it passed 50.2% of examples. GPT-OSS-120B passed 33.9%." },
      { type: "p", text: "That is a real result with a narrow meaning. The small model learned the habits of one dataset, and away from that dataset the large models are still far better." },
      { type: "h2", text: "Checking the answer by running it" },
      { type: "p", text: "Comparing a predicted regex to a reference as text is a poor test, because many different patterns do the same job. So I ran them. For each example I generated strings the pattern should match and strings it should reject. A prediction passes only if it gets all of them right." },
      { type: "table", head: ["Model", "Pass rate", "Compiles"], rows: [
        ["Fine-tuned 1B", "50.2%", "98.8%"],
        ["GPT-OSS-120B", "33.9%", "97.9%"],
        ["Qwen3-32B", "24.7%", "99.3%"],
        ["Llama-3.3-70B", "22.4%", "97.9%"],
        ["Llama-3.1-8B", "13.3%", "98.6%"],
        ["Untrained 1B", "6.4%", "80.4%"],
      ] },
      { type: "p", text: "There are 566 test examples. The last column shows why running them matters: nearly every model writes valid regex almost all the time. Most of it is just the wrong regex." },
      { type: "h2", text: "Most of the work was the data" },
      { type: "p", text: "I threw away 47.7% of the raw examples. The biggest group used & and ~, which mean “and” and “not” in the dataset's own notation. Python accepts a pattern containing & without complaint and treats it as an ordinary ampersand. If I had only dropped patterns that failed to compile, thousands of wrong examples would have stayed in." },
      { type: "p", text: "Another 312 rows matched every string I tried, so a model could pass them by answering .* and learn nothing." },
      { type: "h2", text: "Where it fails" },
      { type: "p", text: "I tried a few prompts from outside the dataset, and it fell apart quickly." },
      { type: "list", items: [
        "Asked for an email address, it wrote a pattern that checks for a capital letter.",
        "Asked for a phone number like 555-123-4567, it matched that exact number and no other.",
        "Asked for anything that is not a digit, it matched strings that contain a digit.",
      ] },
      { type: "p", text: "The last one is my doing. Dropping the ~ rows removed every example of negation, so the model never saw one. It was the right call for a fair evaluation, and it left a hole in what the model can do." },
      { type: "h2", text: "What I take from it" },
      { type: "p", text: "If a task is narrow and you can check answers automatically, a small fine-tuned model is worth trying before you pay for a large one. Some of the advantage is just formatting. In one example GPT-OSS-120B wrote a correct pattern but wrapped it in Python's r'...', so it failed. A specialist trained to output only the pattern avoids that." },
      { type: "p", text: "I would not use this model for general regex writing. I would use the method again for a task where the inputs all look alike." },
    ],
  },
]
