export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  views: string;
  category: string;
  thumbnailType:
    | "featured-gemini"
    | "directory"
    | "multi-agent"
    | "surveillance"
    | "devops"
    | "scraping"
    | "rag-fail"
    | "prompt-context-harness"
    | "rag-alternatives"
    | "eval-driven";
  tags: string[];
  takeaways: string[];
  sections: ArticleSection[];
}

export interface RecentPost {
  id: string;
  slug: string;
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

export const FEATURED_ARTICLE: BlogArticle = {
  id: "featured",
  slug: "7-gemini-prompts-to-restore-old-photos",
  title:
    "7 Gemini Prompts to Restore Old Photos (with Before and After Samples)",
  excerpt:
    "Learn how to repair scratches, fix faded colors, sharpen blurry portraits, and preserve authentic facial details using 7 tested Google Gemini prompts.",
  author: "AI Tool Nest",
  authorRole: "Editorial Team",
  date: "Dec 5, 2026",
  readTime: "7 min read",
  views: "4,820",
  category: "How-to & Guides",
  thumbnailType: "featured-gemini",
  tags: ["Google Gemini", "Photo Restoration", "AI Prompts", "Image Editing"],
  takeaways: [
    "Always specify 'preserve original facial structure and expression' so Gemini does not alter identity.",
    "Run damage removal (scratches, dust, creases) before asking for colorization or lighting enhancement.",
    "Use high-resolution scans (600 DPI+) for the cleanest texture recovery.",
  ],
  sections: [
    {
      id: "why-gemini-works",
      heading: "Why Google Gemini Works So Well for Photo Restoration",
      paragraphs: [
        "Older family photographs often suffer from yellowing, creases, dust spots, and soft focus. Traditional manual retouching in Photoshop can take hours per photo, whereas modern multimodal models like Google Gemini can understand both the damage and the underlying subject.",
        "The secret is giving Gemini structured, constraint-based prompts so it repairs artifacts without inventing unnatural skin textures or changing a person's likeness.",
      ],
    },
    {
      id: "top-prompts",
      heading: "The 7 Tested Prompts for Clean Restoration",
      paragraphs: [
        "Below are the exact prompt patterns we tested across vintage portraits, torn Polaroids, and faded black-and-white prints.",
      ],
      bullets: [
        "Prompt 1 — Scratch & Crease Removal: 'Remove all physical scratches, fold lines, dust specks, and paper tears while preserving 100% of the original facial features and clothing details.'",
        "Prompt 2 — Natural Colorization: 'Colorize this black-and-white portrait with realistic, period-accurate skin tones, natural hair color, and subtle fabric hues without oversaturation.'",
        "Prompt 3 — Deblur & Sharpness Recovery: 'Gently sharpen out-of-focus edges around the eyes, hair, and collar while keeping natural film grain intact.'",
        "Prompt 4 — Faded Contrast Balance: 'Restore tonal range, deepen washed-out shadows, and balance highlights without blowing out bright areas.'",
        "Prompt 5 — Missing Corner Reconstruction: 'Reconstruct the torn background edge seamlessly to match the studio backdrop texture and lighting.'",
        "Prompt 6 — Studio Lighting Cleanup: 'Reduce harsh flash glare and uneven sepia staining while keeping authentic vintage warmth.'",
        "Prompt 7 — Print-Ready Upscale: 'Enhance fine details for a clean 300 DPI archival print without adding artificial plastic smoothing.'",
      ],
      tip: "Pro Tip: If a photo has heavy damage AND needs colorization, run Prompt 1 first, download the clean monochrome image, and then apply Prompt 2 in a second pass.",
    },
    {
      id: "best-practices",
      heading: "Common Mistakes to Avoid",
      paragraphs: [
        "Avoid vague instructions like 'make this look modern and HD.' That phrasing often triggers aggressive smoothing that erases wrinkles, freckles, and authentic period character.",
        "Instead, anchor every prompt with preservation constraints and inspect the before/after side by side before saving your final archive.",
      ],
    },
  ],
};

export const RECENT_POSTS: RecentPost[] = [
  {
    id: "r1",
    slug: "how-multi-agent-ai-systems-solve-complex-business-problems",
    title: "Nvidia Nemo: What It Is and How It Can Help",
    date: "Dec 4, 2026",
    readTime: "6 min read",
    thumbVariant: "nemo",
  },
  {
    id: "r2",
    slug: "tested-6-web-scraping-apis-2026",
    title: "Canva vs. Adobe Express: Which Is Better for Your Workflow?",
    date: "Dec 3, 2026",
    readTime: "7 min read",
    thumbVariant: "canva",
  },
  {
    id: "r3",
    slug: "what-is-eval-driven-development-ai-agents",
    title: "How to Build an AI Agent in 2026: A Step-by-Step Tutorial",
    date: "Dec 2, 2026",
    readTime: "9 min read",
    thumbVariant: "agent",
  },
  {
    id: "r4",
    slug: "best-ai-tool-directory-submit-2026",
    title: "Best AI Tools for Small Businesses in 2026: The Ultimate Guide",
    date: "Dec 1, 2026",
    readTime: "8 min read",
    thumbVariant: "smallbiz",
  },
  {
    id: "r5",
    slug: "5-ai-devops-tools-actually-use-2027",
    title: "2026 AI Industry Trends: What's Next for AI in 2027?",
    date: "Nov 30, 2026",
    readTime: "5 min read",
    thumbVariant: "trends",
  },
];

function buildDefaultSections(title: string, excerpt: string): ArticleSection[] {
  return [
    {
      id: "overview",
      heading: "Overview & Why It Matters in 2026",
      paragraphs: [
        excerpt,
        `In this guide on "${title}", we break down practical workflows, real benchmarks, and key trade-offs so you can make confident decisions without wasting hours on trial and error.`,
      ],
    },
    {
      id: "key-criteria",
      heading: "What to Look For Before Choosing",
      paragraphs: [
        "Whether you are evaluating tools for a startup team or scaling an enterprise stack, focusing on measurable outcomes beats chasing hype.",
      ],
      bullets: [
        "Reliability & Latency: Consistent performance under real production workloads.",
        "Transparent Pricing: Predictable usage tiers with clear API or seat limits.",
        "Integration & Workflow Fit: Smooth compatibility with your existing stack.",
        "Observability & Control: Clear logs, evals, and human-in-the-loop safeguards.",
      ],
      tip: "Start with a small, measurable pilot on one real workflow before rolling out any new AI tool across your entire team.",
    },
    {
      id: "implementation",
      heading: "Step-by-Step Implementation Checklist",
      paragraphs: [
        "Define your success metric first—time saved, error reduction, or conversion lift—then test 2–3 contenders side by side on the exact same inputs.",
        "Document your findings and revisit your setup quarterly as models and pricing evolve.",
      ],
    },
  ];
}

export const ARTICLES: BlogArticle[] = [
  {
    id: "1",
    slug: "best-ai-tool-directory-submit-2026",
    title: "The Best AI Tool Directory to Submit Your AI Tool in 2026",
    excerpt:
      "Whether you are launching an AI SaaS or looking for the right directory to gain traction, here are the top platforms to submit to.",
    author: "AI Tool Nest",
    authorRole: "Editorial Team",
    date: "Nov 29, 2026",
    readTime: "6 min read",
    views: "1,420",
    category: "For Founders & Builders",
    thumbnailType: "directory",
    tags: ["AI Directories", "SaaS Launch", "Growth", "Founders"],
    takeaways: [
      "Submit to curated, high-intent directories like AI Tool Nest for quality referral traffic.",
      "Prepare a clear 1-sentence value prop, demo GIF, and transparent pricing before submitting.",
      "Track UTM conversions per directory rather than just raw page views.",
    ],
    sections: buildDefaultSections(
      "The Best AI Tool Directory to Submit Your AI Tool in 2026",
      "Whether you are launching an AI SaaS or looking for the right directory to gain traction, here are the top platforms to submit to."
    ),
  },
  {
    id: "2",
    slug: "how-multi-agent-ai-systems-solve-complex-business-problems",
    title: "How Multi-Agent AI Systems Can Solve Complex Business Problems",
    excerpt:
      "Discover how collaborative AI agents help businesses automate complex operations, manage workflows, and scale faster in 2026.",
    author: "AI Tool Nest",
    authorRole: "Editorial Team",
    date: "Nov 28, 2026",
    readTime: "8 min read",
    views: "1,185",
    category: "Workflows & Automation",
    thumbnailType: "multi-agent",
    tags: ["Multi-Agent", "Automation", "AI Workflows", "Enterprise"],
    takeaways: [
      "Split specialized roles (Planner, Researcher, Executor, Reviewer) instead of overloading one prompt.",
      "Use deterministic tool contracts and structured JSON handoffs between agents.",
      "Add human approval gates for high-impact external actions.",
    ],
    sections: buildDefaultSections(
      "How Multi-Agent AI Systems Can Solve Complex Business Problems",
      "Discover how collaborative AI agents help businesses automate complex operations, manage workflows, and scale faster in 2026."
    ),
  },
  {
    id: "3",
    slug: "best-ai-video-surveillance-systems-us-2026",
    title: "Best AI Video Surveillance Systems in the US Right Now (2026 Guide)",
    excerpt:
      "Looking for smarter security? Compare the leading AI video surveillance systems in the US with real-time alerts and cloud analytics.",
    author: "AI Tool Nest",
    authorRole: "Editorial Team",
    date: "Nov 27, 2026",
    readTime: "7 min read",
    views: "980",
    category: "Tool Reviews",
    thumbnailType: "surveillance",
    tags: ["Computer Vision", "Security", "Video AI", "Tool Reviews"],
    takeaways: [
      "Look for edge-based person/vehicle detection to minimize false motion alerts.",
      "Verify end-to-end encryption and flexible retention policies.",
      "Check ONVIF compatibility if you plan to reuse existing cameras.",
    ],
    sections: buildDefaultSections(
      "Best AI Video Surveillance Systems in the US Right Now (2026 Guide)",
      "Looking for smarter security? Compare the leading AI video surveillance systems in the US with real-time alerts and cloud analytics."
    ),
  },
  {
    id: "4",
    slug: "5-ai-devops-tools-actually-use-2027",
    title: "5 AI DevOps Tools I Would Actually Use in 2027",
    excerpt:
      "A practical look at the AI DevOps tools that reduce deployment friction, catch incidents faster, and actually save engineering time.",
    author: "Ayush Jha",
    authorRole: "Senior AI Engineer",
    date: "Nov 26, 2026",
    readTime: "6 min read",
    views: "2,110",
    category: "New Tools",
    thumbnailType: "devops",
    tags: ["DevOps", "CI/CD", "Incident Response", "Engineering"],
    takeaways: [
      "AI incident triage cuts mean-time-to-resolution when paired with structured logs.",
      "Automated PR risk scoring helps teams focus manual reviews where it matters.",
      "Avoid black-box auto-remediation without rollback guardrails.",
    ],
    sections: buildDefaultSections(
      "5 AI DevOps Tools I Would Actually Use in 2027",
      "A practical look at the AI DevOps tools that reduce deployment friction, catch incidents faster, and actually save engineering time."
    ),
  },
  {
    id: "5",
    slug: "tested-6-web-scraping-apis-2026",
    title: "I Tested 6 Web Scraping APIs in 2026: So You Know Which One to Choose",
    excerpt:
      "Comparing the top 6 web scraping APIs on speed, JS rendering, anti-bot bypass, and pricing so you can pick the right stack.",
    author: "Ayush Jha",
    authorRole: "Senior AI Engineer",
    date: "Nov 25, 2026",
    readTime: "9 min read",
    views: "1,840",
    category: "Tool Comparisons",
    thumbnailType: "scraping",
    tags: ["Web Scraping", "APIs", "Data Pipelines", "Benchmarks"],
    takeaways: [
      "Always benchmark JS-heavy pages separately from static HTML endpoints.",
      "Check markdown-output support if feeding scraped content directly into LLMs.",
      "Factor in proxy-retry costs when estimating monthly bills.",
    ],
    sections: buildDefaultSections(
      "I Tested 6 Web Scraping APIs in 2026: So You Know Which One to Choose",
      "Comparing the top 6 web scraping APIs on speed, JS rendering, anti-bot bypass, and pricing so you can pick the right stack."
    ),
  },
  {
    id: "6",
    slug: "why-rag-pipelines-fail-answer-in-document",
    title: "Why RAG Pipelines Fail Even When the Answer Is in the Document",
    excerpt:
      "If your retrieval-augmented generation pipeline still misses obvious answers, here is what breaks in chunking, embeddings, and reranking.",
    author: "Ayush Jha",
    authorRole: "Senior AI Engineer",
    date: "Nov 24, 2026",
    readTime: "7 min read",
    views: "2,540",
    category: "Chatbots & LLMs",
    thumbnailType: "rag-fail",
    tags: ["RAG", "Embeddings", "Vector Search", "LLMs"],
    takeaways: [
      "Fixed-size chunking often splits tables and headers from their context.",
      "Hybrid search (BM25 + dense vectors) plus a cross-encoder reranker fixes most recall misses.",
      "Evaluate retrieval recall independently from LLM generation quality.",
    ],
    sections: buildDefaultSections(
      "Why RAG Pipelines Fail Even When the Answer Is in the Document",
      "If your retrieval-augmented generation pipeline still misses obvious answers, here is what breaks in chunking, embeddings, and reranking."
    ),
  },
  {
    id: "7",
    slug: "prompt-vs-context-vs-harness-engineering",
    title:
      "Prompt Engineering vs. Context Engineering vs. Harness Engineering: What's the Difference?",
    excerpt:
      "Moving beyond basic prompts: how context curation and evaluation harnesses shape reliable AI applications in production.",
    author: "Ayush Jha",
    authorRole: "Senior AI Engineer",
    date: "Nov 22, 2026",
    readTime: "8 min read",
    views: "3,120",
    category: "How-to & Guides",
    thumbnailType: "prompt-context-harness",
    tags: ["Prompt Engineering", "Context Engineering", "AI Architecture"],
    takeaways: [
      "Prompt engineering shapes instructions; context engineering curates the right state and tools.",
      "Harness engineering wraps the model with retries, guardrails, sandboxes, and evals.",
      "Production reliability comes primarily from context + harness design.",
    ],
    sections: buildDefaultSections(
      "Prompt Engineering vs. Context Engineering vs. Harness Engineering: What's the Difference?",
      "Moving beyond basic prompts: how context curation and evaluation harnesses shape reliable AI applications in production."
    ),
  },
  {
    id: "8",
    slug: "alternatives-to-rag-2026",
    title:
      "Alternatives to RAG: Is Retrieval-Augmented Generation Still the Best Way to Build AI?",
    excerpt:
      "From long-context models to fine-tuning and agentic search, explore when RAG shines and when newer architectures win.",
    author: "Ayush Jha",
    authorRole: "Senior AI Engineer",
    date: "Nov 20, 2026",
    readTime: "7 min read",
    views: "1,950",
    category: "Chatbots & LLMs",
    thumbnailType: "rag-alternatives",
    tags: ["RAG Alternatives", "Long Context", "Agentic Search", "LLMs"],
    takeaways: [
      "Long-context caching works great for smaller, cohesive document sets.",
      "Agentic file/grep search outperforms naive vector similarity on codebases.",
      "RAG remains essential for massive, fast-changing knowledge bases.",
    ],
    sections: buildDefaultSections(
      "Alternatives to RAG: Is Retrieval-Augmented Generation Still the Best Way to Build AI?",
      "From long-context models to fine-tuning and agentic search, explore when RAG shines and when newer architectures win."
    ),
  },
  {
    id: "9",
    slug: "what-is-eval-driven-development-ai-agents",
    title: "What Is Eval-Driven Development? How to Improve AI Agents",
    excerpt:
      "A practical breakdown of Eval-Driven Development for AI agents: build datasets, score outputs, and iterate with confidence.",
    author: "Ayush Jha",
    authorRole: "Senior AI Engineer",
    date: "Nov 18, 2026",
    readTime: "6 min read",
    views: "1,675",
    category: "For Founders & Builders",
    thumbnailType: "eval-driven",
    tags: ["Evals", "AI Agents", "Quality Assurance", "Builders"],
    takeaways: [
      "Collect real failure cases from production into a golden eval dataset.",
      "Combine deterministic assertions with LLM-as-a-judge rubrics.",
      "Run evals on every prompt, tool, or model change before shipping.",
    ],
    sections: buildDefaultSections(
      "What Is Eval-Driven Development? How to Improve AI Agents",
      "A practical breakdown of Eval-Driven Development for AI agents: build datasets, score outputs, and iterate with confidence."
    ),
  },
];

export const ALL_ARTICLES: BlogArticle[] = [FEATURED_ARTICLE, ...ARTICLES];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export const FAQS: FaqItem[] = [
  {
    question: "What kind of AI tools does AI Tool Nest cover?",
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
