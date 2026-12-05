export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  views: string;
  category: string;
  thumbnailType:
    | "directory"
    | "multi-agent"
    | "surveillance"
    | "devops"
    | "scraping"
    | "rag-fail"
    | "prompt-context-harness"
    | "rag-alternatives"
    | "eval-driven";
}

export interface RecentPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  thumbVariant: "nemo" | "canva" | "agent" | "smallbiz" | "trends";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CATEGORIES = [
  "All Topics",
  "How-to & Guides",
  "New Tools",
  "Workflows & Automation",
  "Chatbots & LLMs",
  "For Founders & Builders",
  "Tool Reviews",
  "Tool Comparisons",
] as const;

export const RECENT_POSTS: RecentPost[] = [
  {
    id: "r1",
    title: "Nvidia Nemo: What It Is and How It Can Help",
    date: "Dec 4, 2026",
    readTime: "6 min read",
    thumbVariant: "nemo",
  },
  {
    id: "r2",
    title: "Canva vs. Adobe Express: Which Is Better for Your Workflow?",
    date: "Dec 3, 2026",
    readTime: "7 min read",
    thumbVariant: "canva",
  },
  {
    id: "r3",
    title: "How to Build an AI Agent in 2026: A Step-by-Step Tutorial",
    date: "Dec 2, 2026",
    readTime: "9 min read",
    thumbVariant: "agent",
  },
  {
    id: "r4",
    title: "Best AI Tools for Small Businesses in 2026: The Ultimate Guide",
    date: "Dec 1, 2026",
    readTime: "8 min read",
    thumbVariant: "smallbiz",
  },
  {
    id: "r5",
    title: "2026 AI Industry Trends: What's Next for AI in 2027?",
    date: "Nov 30, 2026",
    readTime: "5 min read",
    thumbVariant: "trends",
  },
];

export const ARTICLES: BlogArticle[] = [
  {
    id: "1",
    slug: "best-ai-tool-directory-submit-2026",
    title: "The Best AI Tool Directory to Submit Your AI Tool in 2026",
    excerpt:
      "Whether you are launching an AI SaaS or looking for the right directory to gain traction, here are the top platforms to submit to.",
    author: "SimplifyAITools",
    date: "Nov 29, 2026",
    readTime: "6 min read",
    views: "1,420",
    category: "For Founders & Builders",
    thumbnailType: "directory",
  },
  {
    id: "2",
    slug: "how-multi-agent-ai-systems-solve-complex-business-problems",
    title: "How Multi-Agent AI Systems Can Solve Complex Business Problems",
    excerpt:
      "Discover how collaborative AI agents help businesses automate complex operations, manage workflows, and scale faster in 2026.",
    author: "SimplifyAITools",
    date: "Nov 28, 2026",
    readTime: "8 min read",
    views: "1,185",
    category: "Workflows & Automation",
    thumbnailType: "multi-agent",
  },
  {
    id: "3",
    slug: "best-ai-video-surveillance-systems-us-2026",
    title: "Best AI Video Surveillance Systems in the US Right Now (2026 Guide)",
    excerpt:
      "Looking for smarter security? Compare the leading AI video surveillance systems in the US with real-time alerts and cloud analytics.",
    author: "SimplifyAITools",
    date: "Nov 27, 2026",
    readTime: "7 min read",
    views: "980",
    category: "Tool Reviews",
    thumbnailType: "surveillance",
  },
  {
    id: "4",
    slug: "5-ai-devops-tools-actually-use-2027",
    title: "5 AI DevOps Tools I Would Actually Use in 2027",
    excerpt:
      "A practical look at the AI DevOps tools that reduce deployment friction, catch incidents faster, and actually save engineering time.",
    author: "Ayush Jha",
    date: "Nov 26, 2026",
    readTime: "6 min read",
    views: "2,110",
    category: "New Tools",
    thumbnailType: "devops",
  },
  {
    id: "5",
    slug: "tested-6-web-scraping-apis-2026",
    title: "I Tested 6 Web Scraping APIs in 2026: So You Know Which One to Choose",
    excerpt:
      "Comparing the top 6 web scraping APIs on speed, JS rendering, anti-bot bypass, and pricing so you can pick the right stack.",
    author: "Ayush Jha",
    date: "Nov 25, 2026",
    readTime: "9 min read",
    views: "1,840",
    category: "Tool Comparisons",
    thumbnailType: "scraping",
  },
  {
    id: "6",
    slug: "why-rag-pipelines-fail-answer-in-document",
    title: "Why RAG Pipelines Fail Even When the Answer Is in the Document",
    excerpt:
      "If your retrieval-augmented generation pipeline still misses obvious answers, here is what breaks in chunking, embeddings, and reranking.",
    author: "Ayush Jha",
    date: "Nov 24, 2026",
    readTime: "7 min read",
    views: "2,540",
    category: "Chatbots & LLMs",
    thumbnailType: "rag-fail",
  },
  {
    id: "7",
    slug: "prompt-vs-context-vs-harness-engineering",
    title:
      "Prompt Engineering vs. Context Engineering vs. Harness Engineering: What's the Difference?",
    excerpt:
      "Moving beyond basic prompts: how context curation and evaluation harnesses shape reliable AI applications in production.",
    author: "Ayush Jha",
    date: "Nov 22, 2026",
    readTime: "8 min read",
    views: "3,120",
    category: "How-to & Guides",
    thumbnailType: "prompt-context-harness",
  },
  {
    id: "8",
    slug: "alternatives-to-rag-2026",
    title:
      "Alternatives to RAG: Is Retrieval-Augmented Generation Still the Best Way to Build AI?",
    excerpt:
      "From long-context models to fine-tuning and agentic search, explore when RAG shines and when newer architectures win.",
    author: "Ayush Jha",
    date: "Nov 20, 2026",
    readTime: "7 min read",
    views: "1,950",
    category: "Chatbots & LLMs",
    thumbnailType: "rag-alternatives",
  },
  {
    id: "9",
    slug: "what-is-eval-driven-development-ai-agents",
    title: "What Is Eval-Driven Development? How to Improve AI Agents",
    excerpt:
      "A practical breakdown of Eval-Driven Development for AI agents: build datasets, score outputs, and iterate with confidence.",
    author: "Ayush Jha",
    date: "Nov 18, 2026",
    readTime: "6 min read",
    views: "1,675",
    category: "For Founders & Builders",
    thumbnailType: "eval-driven",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What kind of AI tools does SimplifyAITools cover?",
    answer:
      "We cover practical AI tools across productivity, software development, marketing, design, video, customer support, and multi-agent workflows—focusing on real-world utility rather than hype.",
  },
  {
    question: "Are your tool reviews sponsored or biased?",
    answer:
      "No. Our editorial reviews and comparisons are independent and hands-on. If an article ever includes an affiliate link or sponsored placement, it is clearly disclosed.",
  },
  {
    question: "How can I submit my AI tool to be featured or reviewed?",
    answer:
      "Click the 'Submit a Tool' button at the top of the page or in the footer to share your product details, pricing, and key use cases with our editorial team.",
  },
  {
    question: "Do you accept guest posts or expert contributions?",
    answer:
      "Yes! Builders, practitioners, and AI researchers can submit practical guides, benchmarks, and case studies via the 'Submit an Article' workflow.",
  },
  {
    question: "How often do you publish new articles?",
    answer:
      "We publish new tutorials, tool comparisons, and deep dives multiple times a week so you stay up to date with fast-moving AI releases.",
  },
  {
    question: "How can I get updates without checking the blog?",
    answer:
      "You can subscribe to our weekly AI Newsletter from the top navigation bar to get our best tool picks and guides delivered directly to your inbox.",
  },
];
