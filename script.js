function hexToRgb(hex) {
  const n = hex.replace('#', '');
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)].join(',');
}

function skin(accent) {
  const c = hexToRgb(accent);
  return {
    accent,
    iconBg: `rgba(${c},0.15)`,
    iconBorder: `rgba(${c},0.3)`,
    glow: `rgba(${c},0.08)`,
    badgeBg: `rgba(${c},0.1)`,
    badgeColor: accent,
    badgeBorder: `rgba(${c},0.3)`,
  };
}

function entry(data) {
  return { ...skin(data.accent), ...data };
}

const ACCESS_LABELS = {
  'open-weight': 'Open-weight',
  api: 'API',
  app: 'App only',
};

const STATUS_LABELS = {
  current: 'Current',
  legacy: 'Legacy',
};

const models = [
  // LLM
  entry({
    id: 1, name: "GPT-4o", org: "OpenAI", type: "llm", icon: "🧠", accent: "#10a37f",
    status: "legacy", access: "api", year: 2024,
    desc: "OpenAI's 2024 omnimodal model for text, audio, and images. ChatGPT retired it on 13 February 2026; later GPT-5 and GPT-6 models replaced it as OpenAI's flagship line.",
    useTags: ["Customer Support", "Code Generation", "Content Writing", "Data Analysis", "Education"],
    useCases: [
      "Automated Tier-1 customer support at enterprise scale",
      "Generated and reviewed code across 50+ programming languages",
      "Wrote long-form blog posts, marketing copy, and reports",
      "Interpreted uploaded charts and documents for business intelligence",
      "Powered real-time AI tutors in edtech applications"
    ],
    specs: { "Release": "2024", "Context": "128K tokens", "Access": "API", "Modality": "Text/Image/Audio" }
  }),
  entry({
    id: 2, name: "Claude 3.5 Sonnet", org: "Anthropic", type: "llm", icon: "🔮", accent: "#7c6fff",
    status: "legacy", access: "api", year: 2024,
    desc: "Anthropic's 2024 safety-focused model, known for coding and nuanced analysis. Succeeded by the Claude 5.x family, including Opus 5.6 and Sonnet 5.6.",
    useTags: ["Legal Analysis", "Coding", "Research", "Writing", "Reasoning"],
    useCases: [
      "Drafted and reviewed complex legal contracts",
      "Performed multi-step mathematical and logical reasoning chains",
      "Generated comprehensive research summaries from papers",
      "Powered agentic coding assistants for software development",
      "Created nuanced narrative content for games and storytelling"
    ],
    specs: { "Release": "2024", "Context": "200K tokens", "Access": "API + Claude.ai", "Modality": "Text/Image" }
  }),
  entry({
    id: 4, name: "Llama 3.1 405B", org: "Meta AI", type: "llm", icon: "🦙", accent: "#1877f2",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "Meta's 2024 open-weight flagship, used for private on-premise deployment. Later Llama and Muse models superseded it for frontier work.",
    useTags: ["Self-hosted AI", "Fine-tuning", "Research", "Privacy-first Apps", "Agents"],
    useCases: [
      "Hospital systems deployed on-premise to protect patient data",
      "Companies fine-tuned for proprietary domain knowledge",
      "Academic researchers built open experiments without API costs",
      "Created multi-agent workflows for complex automation",
      "Powered sovereign AI systems in regulated industries"
    ],
    specs: { "Release": "2024", "Params": "405B", "Access": "Open-weight", "Modality": "Text" }
  }),
  entry({
    id: 5, name: "Mistral Large 2", org: "Mistral AI", type: "llm", icon: "🌬️", accent: "#ff6b6b",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "Mistral's 2024 multilingual flagship for function calling and enterprise apps. Mistral 5 Flash is the current open-weight successor in this catalog.",
    useTags: ["Multilingual", "Function Calling", "Enterprise", "EU Compliance", "RAG"],
    useCases: [
      "Multilingual customer service bots in 80+ languages",
      "Structured function calling for business automation pipelines",
      "GDPR-compliant AI for European enterprises",
      "Real-time translation and localization at scale",
      "Retrieval-augmented generation for knowledge bases"
    ],
    specs: { "Release": "2024", "Context": "128K tokens", "Access": "API + Open-weight", "Modality": "Text" }
  }),
  entry({
    id: 6, name: "Command R+", org: "Cohere", type: "llm", icon: "📡", accent: "#00f5c4",
    status: "current", access: "api", year: 2024,
    desc: "Enterprise RAG-optimized LLM built for production search, grounding, and accurate business knowledge retrieval.",
    useTags: ["Enterprise RAG", "Search", "Grounding", "Business AI", "Document Q&A"],
    useCases: [
      "Internal enterprise search over millions of documents",
      "Legal discovery tools for law firms and compliance teams",
      "Grounded financial reporting with citation tracking",
      "Customer-facing product knowledge bots for e-commerce",
      "Analyst-grade research synthesis for investment firms"
    ],
    specs: { "Release": "2024", "Context": "128K tokens", "Access": "API", "Modality": "Text" }
  }),
  entry({
    id: 7, name: "DeepSeek-R1", org: "DeepSeek", type: "llm", icon: "🔬", accent: "#ffd166",
    status: "legacy", access: "open-weight", year: 2025,
    desc: "DeepSeek's 2025 open-weight reasoning model. DeepSeek V4.1 Flash is the current open-weight entry in this catalog.",
    useTags: ["Math Olympiad", "Complex Reasoning", "Open Source", "Cost Efficient", "STEM"],
    useCases: [
      "Solving competition-level mathematics and olympiad problems",
      "Multi-step logical puzzle solving for game AI",
      "Low-cost alternative for enterprise reasoning tasks",
      "Scientific hypothesis generation for research labs",
      "Complex legal reasoning and case analysis"
    ],
    specs: { "Release": "2025", "Params": "671B (MoE)", "Access": "Open-weight", "Modality": "Text" }
  }),
  entry({
    id: 8, name: "Grok-2", org: "xAI", type: "llm", icon: "⚡", accent: "#ffa500",
    status: "legacy", access: "api", year: 2024,
    desc: "xAI's 2024 assistant with real-time X access. Grok 4.7 is the current closed model from xAI in this catalog.",
    useTags: ["Real-time News", "Social Media", "Creative Writing", "Humor", "Market Intel"],
    useCases: [
      "Real-time social media analysis and trend detection on X",
      "Financial market sentiment analysis from live tweets",
      "Unfiltered creative content generation",
      "Political discourse monitoring and analysis",
      "Breaking news summarization as events unfold"
    ],
    specs: { "Release": "2024", "Context": "128K tokens", "Access": "X Premium+", "Modality": "Text/Image" }
  }),
  entry({
    id: 44, name: "Gemma 2", org: "Google DeepMind", type: "llm", icon: "💠", accent: "#4285f4",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "Google's 2024 lightweight open model family for edge deployment. Gemma 4 replaced it as the current open family.",
    useTags: ["Edge Deployment", "Mobile AI", "On-device", "Fine-tuning", "Low-latency"],
    useCases: [
      "AI features in Android apps running entirely on-device",
      "Low-cost inference for resource-constrained startups",
      "Privacy-preserving on-device text processing",
      "Fine-tuned for domain-specific enterprise use cases",
      "Educational deployments in low-bandwidth environments"
    ],
    specs: { "Release": "2024", "Sizes": "2B, 9B, 27B", "Access": "Open-weight", "Modality": "Text" }
  }),
  entry({
    id: 45, name: "Phi-3", org: "Microsoft", type: "llm", icon: "🪟", accent: "#0078d4",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "Microsoft's 2024 small language model for phones and laptops. Phi-4 Mini is the current on-device successor.",
    useTags: ["Mobile AI", "Edge Computing", "IoT", "Offline AI", "Enterprise"],
    useCases: [
      "AI assistants running fully offline on mobile devices",
      "Copilot features embedded directly in Windows",
      "IoT devices with embedded intelligence for local decisions",
      "Enterprise compliance tools processing data without cloud",
      "Emerging markets with limited internet access"
    ],
    specs: { "Release": "2024", "Size": "3.8B params", "Access": "Open-weight", "Runs on": "Phone/Laptop" }
  }),
  entry({
    id: 51, name: "GPT-6.3 Astra", org: "OpenAI", type: "llm", icon: "🧠", accent: "#10a37f",
    status: "current", access: "api", year: 2026,
    desc: "OpenAI's December 2026 flagship. Strong on dense documents, science, and legal work, with text, image, and audio input plus a 1.05M-token context window.",
    useTags: ["Science", "Legal", "Documents", "Audio", "Reasoning"],
    useCases: [
      "Reviews long contracts and regulatory filings with citations",
      "Works through scientific papers, tables, and figures together",
      "Handles voice and document workflows in one model",
      "Supports analyst research across large evidence packs",
      "Powers ChatGPT and API products that need frontier reasoning"
    ],
    specs: { "Release": "11 Dec 2026", "Context": "1.05M tokens", "Access": "API + ChatGPT", "Price": "$8 / $40 per 1M" }
  }),
  entry({
    id: 52, name: "Claude Opus 5.6", org: "Anthropic", type: "llm", icon: "🔮", accent: "#7c6fff",
    status: "current", access: "api", year: 2026,
    desc: "Anthropic's 21 December 2026 flagship. Leads current composite intelligence scores, with 1M-token context and strong coding and automation results.",
    useTags: ["Coding", "Agents", "Legal", "Research", "Automation"],
    useCases: [
      "Runs long agentic coding sessions across large repositories",
      "Drafts and reviews high-stakes legal and policy documents",
      "Coordinates multi-step business workflows with tools",
      "Produces careful research briefs from mixed sources",
      "Serves as the default model on paid Claude plans"
    ],
    specs: { "Release": "21 Dec 2026", "Context": "1M tokens", "Access": "API + Claude", "Price": "$4 / $20 per 1M" }
  }),
  entry({
    id: 53, name: "Claude Sonnet 5.6", org: "Anthropic", type: "llm", icon: "💜", accent: "#7c6fff",
    status: "current", access: "api", year: 2026,
    desc: "Anthropic's 21 December 2026 default model. Near-flagship quality at a lower price, with 1M-token context for everyday coding and knowledge work.",
    useTags: ["Everyday Work", "Coding", "Writing", "Support", "Budget"],
    useCases: [
      "Default assistant for free and high-volume Claude usage",
      "Writes and reviews production code at lower cost than Opus",
      "Handles customer support drafts with a consistent tone",
      "Summarizes meetings and long documents quickly",
      "Fits teams that need quality without flagship pricing"
    ],
    specs: { "Release": "21 Dec 2026", "Context": "1M tokens", "Access": "API + Claude", "Price": "$2 / $10 per 1M" }
  }),
  entry({
    id: 54, name: "Claude Fable 5.2", org: "Anthropic", type: "llm", icon: "📖", accent: "#7c6fff",
    status: "current", access: "api", year: 2026,
    desc: "Anthropic's November 2026 model for expert knowledge work and polished deliverables, with 1M-token context and strong writing quality.",
    useTags: ["Expert Q&A", "Writing", "Research", "Deliverables", "Analysis"],
    useCases: [
      "Produces board-ready memos and polished long-form reports",
      "Answers specialist questions that need careful caveats",
      "Edits technical writing for clarity and structure",
      "Synthesizes literature reviews for research teams",
      "Supports consultants preparing client-facing analysis"
    ],
    specs: { "Release": "9 Nov 2026", "Context": "1M tokens", "Access": "API + Claude", "Price": "$8 / $40 per 1M" }
  }),
  entry({
    id: 55, name: "Grok 4.7", org: "xAI", type: "llm", icon: "⚡", accent: "#ffa500",
    status: "current", access: "api", year: 2026,
    desc: "xAI's current closed model, priced for high-volume use with a 500K-token context. Strong on agentic automation and less filtered creative work.",
    useTags: ["Agents", "Automation", "Creative", "Low Cost", "Real-time"],
    useCases: [
      "Runs cheaper agent loops for operations and research tasks",
      "Drafts informal and creative copy with fewer refusals",
      "Monitors live topics and social conversation",
      "Supports internal tools that need fast, inexpensive tokens",
      "Handles long chats without jumping to a larger flagship"
    ],
    specs: { "Release": "21 Sep 2026", "Context": "500K tokens", "Access": "API + Grok", "Price": "$2 / $6 per 1M" }
  }),
  entry({
    id: 56, name: "Muse Wonder", org: "Meta AI", type: "llm", icon: "✨", accent: "#1877f2",
    status: "current", access: "api", year: 2026,
    desc: "Meta's October 2026 closed frontier model. Strong on math and multimodal input, with 1M-token context via API or Muse subscriptions.",
    useTags: ["Math", "Multimodal", "Reasoning", "API", "Research"],
    useCases: [
      "Solves advanced math and contest-style problems",
      "Reads charts, screenshots, and documents with the prompt",
      "Supports research assistants that need long context",
      "Powers Meta's Muse products for paid users",
      "Gives developers a closed Meta alternative to open Llama weights"
    ],
    specs: { "Release": "12 Oct 2026", "Context": "1M tokens", "Access": "API + Muse", "Price": "$4 / $20 per 1M" }
  }),
  entry({
    id: 57, name: "DeepSeek V4.1 Flash", org: "DeepSeek", type: "llm", icon: "🔬", accent: "#ffd166",
    status: "current", access: "open-weight", year: 2026,
    desc: "DeepSeek's current open-weight Flash model. The December 2026 weight update leads several independent coding evaluations among models that fit on a few high-end GPUs.",
    useTags: ["Coding", "Open-weight", "Self-host", "Low Cost", "Agents"],
    useCases: [
      "Self-hosted coding agents on rented H200 clusters",
      "High-volume internal tools without closed-API lock-in",
      "Fine-tuning for proprietary codebases",
      "Batch document processing at low token cost",
      "Research labs reproducing results from published weights"
    ],
    specs: { "Release": "2026", "Weights": "1214 update", "Access": "Open-weight", "Fit": "4× H200 class" }
  }),
  entry({
    id: 58, name: "Kimi K3.1 Pro", org: "Moonshot AI", type: "llm", icon: "🌙", accent: "#5b8def",
    status: "current", access: "open-weight", year: 2026,
    desc: "Moonshot's October 2026 open-weight flagship. A 2.8T-parameter mixture-of-experts model with 1M-token context, aimed at reasoning and long agentic coding.",
    useTags: ["Agents", "Coding", "Long Context", "Reasoning", "Open-weight"],
    useCases: [
      "Long-horizon coding agents that keep a full repository in context",
      "Research workflows that need tool use over many steps",
      "Self-hosted deployments for teams that cannot send data out",
      "Math and science assistance with extended thinking",
      "Document analysis across very large corpora"
    ],
    specs: { "Release": "Oct 2026", "Params": "2.8T MoE", "Context": "1.05M tokens", "Access": "Open-weight" }
  }),
  entry({
    id: 59, name: "GLM-5.3", org: "Z.ai", type: "llm", icon: "🧮", accent: "#3dd6c6",
    status: "current", access: "open-weight", year: 2026,
    desc: "Z.ai's August 2026 open-weight model. A 753B-parameter system used for coding, agents, and bilingual Chinese-English work.",
    useTags: ["Coding", "Bilingual", "Agents", "Open-weight", "Enterprise"],
    useCases: [
      "Enterprise coding assistants on private infrastructure",
      "Chinese and English document workflows in one model",
      "Agent pipelines that call tools and write patches",
      "Academic labs comparing open frontier systems",
      "Batch evaluation of software engineering tasks"
    ],
    specs: { "Release": "Aug 2026", "Params": "753B", "Access": "Open-weight", "Modality": "Text" }
  }),
  entry({
    id: 60, name: "Qwen4-35B-A3B", org: "Alibaba", type: "llm", icon: "🟠", accent: "#ff6a00",
    status: "current", access: "open-weight", year: 2026,
    desc: "Alibaba's December 2026 compact mixture-of-experts model. About 35B total parameters with 3B active, built for cheap serving and local deployment.",
    useTags: ["Efficient", "Open-weight", "Coding", "Low Cost", "Local"],
    useCases: [
      "Serves chat and coding on a small GPU budget",
      "Runs private assistants for startups and labs",
      "Handles high-volume classification and extraction",
      "Acts as a worker model beside a larger flagship",
      "Fine-tunes quickly for domain-specific tasks"
    ],
    specs: { "Release": "4 Dec 2026", "Params": "35B-A3B", "Context": "1M tokens", "Access": "Open-weight" }
  }),
  entry({
    id: 61, name: "Mistral 5 Flash", org: "Mistral AI", type: "llm", icon: "🌬️", accent: "#ff6b6b",
    status: "current", access: "open-weight", year: 2026,
    desc: "Mistral's December 2026 open-weight Flash model. Compact enough for a few H200 GPUs, with strong coding results at low cost per task.",
    useTags: ["Coding", "Open-weight", "Europe", "Efficient", "Self-host"],
    useCases: [
      "EU teams self-host a current coding model on modest clusters",
      "Product features that need fast, inexpensive completions",
      "Agent workers that run many parallel coding sessions",
      "On-prem deployments with open weights and local logs",
      "Fine-tuning for French and other European languages"
    ],
    specs: { "Release": "Dec 2026", "Access": "Open-weight", "Fit": "4× H200 class", "Focus": "Coding + chat" }
  }),
  entry({
    id: 62, name: "Amazon Ergo", org: "Amazon", type: "llm", icon: "📦", accent: "#ff9900",
    status: "current", access: "open-weight", year: 2026,
    desc: "Amazon's December 2026 open-weight mixture-of-experts model, about 1.1T parameters, aimed at coding and enterprise agent workloads.",
    useTags: ["Coding", "Enterprise", "AWS", "Open-weight", "Agents"],
    useCases: [
      "AWS customers run a current open model next to Bedrock apps",
      "Software teams evaluate coding agents on private code",
      "Long-horizon internal automation with tool use",
      "Research groups study large MoE serving costs",
      "Hybrid setups that keep sensitive prompts on owned hardware"
    ],
    specs: { "Release": "Dec 2026", "Params": "1.1T MoE", "Access": "Open-weight", "Focus": "Coding agents" }
  }),
  entry({
    id: 63, name: "Gemma 4", org: "Google DeepMind", type: "llm", icon: "💠", accent: "#4285f4",
    status: "current", access: "open-weight", year: 2026,
    desc: "Google's April 2026 open family under Apache 2.0. Sizes run from edge E2B/E4B models to 26B MoE and 31B dense checkpoints, with multimodal input.",
    useTags: ["Open-weight", "Multimodal", "Fine-tuning", "On-prem", "Apache 2.0"],
    useCases: [
      "Companies fine-tune Gemma 4 for private assistants",
      "Developers ship image-and-text features without a closed API",
      "Researchers start from Apache-licensed checkpoints",
      "Workstations run the 26B and 31B models offline",
      "Android and edge teams share a family with the E-series models"
    ],
    specs: { "Release": "2 Apr 2026", "Sizes": "E2B to 31B", "Access": "Open-weight", "License": "Apache 2.0" }
  }),

  // MULTIMODAL
  entry({
    id: 3, name: "Gemini 1.5 Pro", org: "Google DeepMind", type: "multimodal", icon: "💫", accent: "#4285f4",
    status: "legacy", access: "api", year: 2024,
    desc: "Google's 2024 multimodal model with a 1M-token context window. Gemini Helium, Neon, and Carbon are the current Gemini 4 replacements.",
    useTags: ["Video Analysis", "Code Understanding", "Document Q&A", "Search", "Research"],
    useCases: [
      "Analyzed full-length movies for content moderation",
      "Reasoned over entire GitHub repositories",
      "Answered questions from 1,000-page PDFs",
      "Processed hours of audio transcripts for meeting summaries",
      "Integrated with Google Search for grounded answers"
    ],
    specs: { "Release": "2024", "Context": "1M tokens", "Access": "API + AI Studio", "Modality": "Text/Image/Video/Audio" }
  }),
  entry({
    id: 28, name: "Gemini Ultra", org: "Google DeepMind", type: "multimodal", icon: "🌐", accent: "#4285f4",
    status: "legacy", access: "api", year: 2024,
    desc: "Google's 2024 high-end multimodal model for text, image, audio, video, and code. Later Gemini generations replaced it.",
    useTags: ["Research", "Expert Tasks", "Long Video", "Science", "Education"],
    useCases: [
      "Medical researchers analyzed multi-hour surgical videos",
      "Scientists ran computational chemistry reasoning",
      "Educators received expert-level STEM tutoring",
      "Legal teams processed case files with documents and audio",
      "Analysts synthesized multi-source multimedia briefings"
    ],
    specs: { "Release": "2024", "Context": "1M tokens", "Access": "Google One AI Premium", "Modality": "All" }
  }),
  entry({
    id: 29, name: "LLaVA 1.6", org: "Haotian Liu et al.", type: "multimodal", icon: "🦅", accent: "#00f5c4",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "Open visual instruction model connecting language models with vision encoders. Later open multimodal families superseded it.",
    useTags: ["Open Source", "On-Premise", "Research", "Medical", "Chart Analysis"],
    useCases: [
      "Academic labs deployed locally for vision-language research",
      "Hospitals analyzed medical images with data privacy guarantees",
      "Interpreted scientific charts and plots in research papers",
      "Accessibility tools described visual content",
      "Factory automation combined vision with language commands"
    ],
    specs: { "Release": "2024", "Access": "Open-weight", "Modality": "Image+Text", "Base": "LLaMA" }
  }),
  entry({
    id: 48, name: "NotebookLM", org: "Google", type: "multimodal", icon: "📓", accent: "#ffd166",
    status: "current", access: "app", year: 2024,
    desc: "AI research assistant grounded in user-uploaded documents, generating summaries, Q&A, and podcast-style audio discussions.",
    useTags: ["Research", "Studying", "Document Q&A", "Podcast Generation", "Note-taking"],
    useCases: [
      "Students upload textbooks and quiz themselves before exams",
      "Researchers synthesize dozens of papers into coherent summaries",
      "Journalists analyze document dumps and find key narratives",
      "Executives get audio briefings from uploaded board reports",
      "Lawyers review case documents through conversational Q&A"
    ],
    specs: { "Release": "2024", "Access": "App", "Sources": "Uploaded docs", "Output": "Text + Audio" }
  }),
  entry({
    id: 64, name: "Gemini Helium", org: "Google DeepMind", type: "multimodal", icon: "🎈", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "Google's 18 December 2026 fast Gemini 4 model. Built for high-volume work, parallel subagents, and lower latency, with a 1M-token context.",
    useTags: ["High Volume", "Agents", "Coding", "Low Latency", "Multimodal"],
    useCases: [
      "Runs many parallel subagents for business workflows",
      "Handles everyday coding turns faster than larger Gemini models",
      "Processes documents, images, audio, and video in one API",
      "Powers Gemini app, Search AI Mode, and Antigravity",
      "Fits production routes that need cost and speed together"
    ],
    specs: { "Release": "18 Dec 2026", "Context": "1M tokens", "Access": "API + Gemini app", "Price": "$1.50 / $7.50 per 1M" }
  }),
  entry({
    id: 65, name: "Gemini Carbon", org: "Google DeepMind", type: "multimodal", icon: "⬛", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "Google's deepest Gemini 4 reasoning model. Spends more thinking tokens on long-horizon work such as deep research, proofs, and security audits.",
    useTags: ["Deep Research", "Security", "Long Horizon", "Science", "Verification"],
    useCases: [
      "Runs multi-hour background investigations across repositories",
      "Checks fixes against tests before returning a result",
      "Supports formal reasoning and scientific analysis",
      "Handles security audits that need slower, deeper review",
      "Takes over when faster Gemini models stall on a hard task"
    ],
    specs: { "Release": "2026", "Context": "1M tokens", "Access": "API + AI Ultra", "Price": "$4 / $20 per 1M" }
  }),
  entry({
    id: 66, name: "Gemini Neon", org: "Google DeepMind", type: "multimodal", icon: "💜", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "Google's Gemini 4 model for complex coding and knowledge work. Deeper reasoning than Helium, faster completion than Carbon.",
    useTags: ["Software Engineering", "Knowledge Work", "Science", "Debugging", "Multimodal"],
    useCases: [
      "Refactors multiple files while a developer waits on the reply",
      "Debugs repository-wide failures with tool use",
      "Analyzes dense technical documents and datasets",
      "Supports science workflows that need stronger reasoning",
      "Sits between Helium speed and Carbon depth"
    ],
    specs: { "Release": "2026", "Context": "1M tokens", "Access": "API + AI Pro/Ultra", "Price": "$3 / $15 per 1M" }
  }),

  // VISION
  entry({
    id: 9, name: "GPT-4 Vision", org: "OpenAI", type: "vision", icon: "👁️", accent: "#10a37f",
    status: "legacy", access: "api", year: 2023,
    desc: "OpenAI's 2023 vision add-on for GPT-4. Later omnimodal GPT models absorbed image understanding.",
    useTags: ["Medical Imaging", "Manufacturing QA", "Accessibility", "Document OCR", "Retail"],
    useCases: [
      "Radiology tools detected anomalies in X-rays and MRI scans",
      "Factory QA systems inspected products for defects",
      "Described images aloud for visually impaired users",
      "Extracted data from scanned paper forms",
      "Visual search matched e-commerce products"
    ],
    specs: { "Release": "2023", "Modality": "Image+Text", "Access": "API", "Resolution": "High" }
  }),
  entry({
    id: 10, name: "CLIP", org: "OpenAI", type: "vision", icon: "🔗", accent: "#ff6b6b",
    status: "current", access: "open-weight", year: 2021,
    desc: "Contrastive Language-Image Pretraining learns visual concepts from natural language, enabling zero-shot image classification.",
    useTags: ["Zero-shot Classification", "Image Search", "Content Moderation", "Tagging", "Retrieval"],
    useCases: [
      "Social platforms use CLIP for NSFW content moderation at scale",
      "Image search engines match photos to text queries",
      "Automatic product tagging in e-commerce catalogs",
      "Wildlife species identification from camera trap photos",
      "Art museum digital archive search and discovery"
    ],
    specs: { "Release": "2021", "Modality": "Image+Text", "Access": "Open-weight", "Training": "400M pairs" }
  }),
  entry({
    id: 11, name: "SAM 2", org: "Meta AI", type: "vision", icon: "✂️", accent: "#1877f2",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "Segment Anything Model 2 segments objects in images or video from a click. SAM 3 adds concept prompts and multi-object tracking.",
    useTags: ["Medical Segmentation", "Video Editing", "AR/VR", "Robotics", "Satellite Imagery"],
    useCases: [
      "Tumor segmentation in medical CT scans and MRIs",
      "Video editing tools for one-click background removal",
      "AR apps that precisely segment real-world objects",
      "Surgical robotics for organ and tissue identification",
      "Flood mapping from satellite imagery"
    ],
    specs: { "Release": "2024", "Modality": "Image+Video", "Access": "Open-weight", "Speed": "Real-time" }
  }),
  entry({
    id: 12, name: "YOLO v10", org: "THU & Ultralytics", type: "vision", icon: "🎯", accent: "#ffd166",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "2024 real-time object detector for edge devices. YOLO26 is the current Ultralytics generation in this catalog.",
    useTags: ["Autonomous Vehicles", "Surveillance", "Sports Analytics", "Drone", "Smart Cities"],
    useCases: [
      "Self-driving perception for pedestrian and vehicle detection",
      "Retail stores counting customers and tracking foot traffic",
      "Sports cameras tracking ball and player positions",
      "Drone surveillance for perimeter security",
      "Smart traffic lights using vehicle counts"
    ],
    specs: { "Release": "2024", "Modality": "Image/Video", "Access": "Open-weight", "Speed": "<10ms" }
  }),
  entry({
    id: 49, name: "Amazon Rekognition", org: "Amazon AWS", type: "vision", icon: "👥", accent: "#ff9900",
    status: "current", access: "api", year: 2016,
    desc: "Cloud computer vision service detecting objects, faces, unsafe content, and celebrities at enterprise scale.",
    useTags: ["Face Recognition", "Content Moderation", "Security", "Identity Verification", "Retail Analytics"],
    useCases: [
      "Social platforms moderate millions of uploaded images",
      "Banks verify customer identity from selfie photos",
      "Event security matches attendees to invitation photos",
      "Retailers analyze shopper traffic patterns",
      "News archives automatically tag celebrity photos"
    ],
    specs: { "Release": "2016", "Type": "Computer Vision API", "Access": "AWS", "Features": "10+ vision tasks" }
  }),
  entry({
    id: 86, name: "SAM 3", org: "Meta AI", type: "vision", icon: "✂️", accent: "#1877f2",
    status: "current", access: "open-weight", year: 2025,
    desc: "Meta's promptable concept segmentation model. A noun phrase or example box returns masks and tracking IDs for every matching object in images and video.",
    useTags: ["Segmentation", "Video Tracking", "Annotation", "Robotics", "Editing"],
    useCases: [
      "Turns a text label into training masks for a custom detector",
      "Tracks every instance of a class through a video clip",
      "Cuts out products for catalog and editing tools",
      "Supports medical and industrial labeling pipelines",
      "Bootstraps datasets before a smaller detector is trained"
    ],
    specs: { "Release": "Nov 2025", "Modality": "Image+Video", "Access": "Open-weight", "Prompt": "Text or box" }
  }),
  entry({
    id: 87, name: "YOLO26", org: "Ultralytics", type: "vision", icon: "🎯", accent: "#ffd166",
    status: "current", access: "open-weight", year: 2026,
    desc: "Ultralytics' January 2026 detector for edge devices. Default end-to-end mode drops non-maximum suppression, which simplifies export to phones and embedded chips.",
    useTags: ["Edge Detection", "Real-time", "CPU", "Drones", "Factories"],
    useCases: [
      "Factory cameras detect defects at high frame rates",
      "Drones run onboard detection without a GPU server",
      "Retail analytics count people and products on CPU boxes",
      "Mobile apps export a detector without a custom NMS step",
      "Smart-city cameras track vehicles in real time"
    ],
    specs: { "Release": "14 Jan 2026", "Access": "Open-weight", "License": "AGPL-3.0", "Head": "NMS-free" }
  }),
  entry({
    id: 88, name: "RF-DETR", org: "Roboflow", type: "vision", icon: "📐", accent: "#7c6fff",
    status: "current", access: "open-weight", year: 2026,
    desc: "Roboflow's real-time detection transformer on a DINOv2 backbone. Nano through Large sizes ship under Apache 2.0, with detection and instance segmentation in one API.",
    useTags: ["Detection", "Segmentation", "Transfer Learning", "Apache 2.0", "Real-time"],
    useCases: [
      "Fine-tunes on small custom datasets from factories and labs",
      "Runs real-time detection on T4-class GPUs",
      "Produces instance masks without a second model",
      "Serves commercial products under a permissive license",
      "Pairs with SAM 3 labels in a modern vision pipeline"
    ],
    specs: { "Release": "2026", "Access": "Open-weight", "Backbone": "DINOv2", "License": "Apache 2.0 (N-L)" }
  }),
  entry({
    id: 89, name: "DINOv3", org: "Meta AI", type: "vision", icon: "🦖", accent: "#1877f2",
    status: "current", access: "open-weight", year: 2025,
    desc: "Meta's self-supervised vision backbone, trained on 1.7 billion images and scaled to 7B parameters. A frozen backbone plus a light head works well when labels are scarce.",
    useTags: ["Backbone", "Self-supervised", "Few Labels", "Satellite", "Dense Prediction"],
    useCases: [
      "Trains a detector or segmenter with very few labeled images",
      "Extracts features for retrieval and clustering",
      "Supports satellite models for canopy and land-cover maps",
      "Provides a frozen encoder for robotics perception",
      "Avoids task-specific pretraining when the domain is unusual"
    ],
    specs: { "Release": "Aug 2025", "Params": "Up to 7B", "Access": "Open-weight", "Training": "1.7B images" }
  }),

  // SPEECH
  entry({
    id: 13, name: "Whisper v3", org: "OpenAI", type: "speech", icon: "🎙️", accent: "#8b5cf6",
    status: "current", access: "open-weight", year: 2023,
    desc: "Open-weight automatic speech recognition trained on 680K hours of diverse audio, widely used for transcription and subtitles.",
    useTags: ["Transcription", "Subtitles", "Meeting Notes", "Accessibility", "Podcast"],
    useCases: [
      "Live court reporter replacement for legal proceedings",
      "Auto-generating subtitles for video content creators",
      "Medical visit documentation from doctor-patient conversations",
      "Real-time captioning for deaf and hard-of-hearing communities",
      "Podcast transcript generation for SEO and indexing"
    ],
    specs: { "Release": "2023", "Languages": "100+", "Access": "Open-weight", "Accuracy": "~2% WER" }
  }),
  entry({
    id: 14, name: "ElevenLabs TTS", org: "ElevenLabs", type: "speech", icon: "🔊", accent: "#00f5c4",
    status: "legacy", access: "api", year: 2023,
    desc: "Earlier ElevenLabs text-to-speech and voice cloning stack. Eleven v4 is the current expressive model.",
    useTags: ["Voice Cloning", "Audiobooks", "Game NPCs", "IVR Systems", "Accessibility"],
    useCases: [
      "Publishers converted bestsellers to audiobooks",
      "Game studios created unique NPC voice lines",
      "Content creators dubbed videos in many languages",
      "Interactive voice response systems with natural agents",
      "Accessibility tools read documents aloud"
    ],
    specs: { "Release": "2023", "Languages": "29+", "Access": "API", "Latency": "<500ms" }
  }),
  entry({
    id: 79, name: "Eleven v4", org: "ElevenLabs", type: "speech", icon: "🔊", accent: "#00f5c4",
    status: "current", access: "api", year: 2026,
    desc: "ElevenLabs' September 2026 text-to-speech model. Built for emotive delivery, audio tags, 90+ languages, and a Turbo variant for real-time agents.",
    useTags: ["TTS", "Voice Agents", "Audiobooks", "Dubbing", "Emotion"],
    useCases: [
      "Voice agents speak with tone that matches the conversation",
      "Publishers produce audiobooks with directed delivery",
      "Games generate character lines with inline emotion tags",
      "Support lines pronounce domain terms more reliably",
      "Creators dub video while keeping a cloned voice identity"
    ],
    specs: { "Release": "28 Sep 2026", "Languages": "90+", "Access": "API", "Turbo": "~100ms" }
  }),
  entry({
    id: 80, name: "Gemini Live Duplex 1", org: "Google DeepMind", type: "speech", icon: "🗣️", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "Google's 16 December 2026 full-duplex voice model. It can see, listen, and speak at the same time, with barge-in and 1 FPS camera or screen video.",
    useTags: ["Full Duplex", "Voice Agents", "Barge-in", "Live Video", "Collaboration"],
    useCases: [
      "Lets a caller interrupt an agent mid-sentence",
      "Watches a camera or screen while talking a user through a task",
      "Supports live tutoring with overlapping speech",
      "Powers accessibility tools that listen and describe continuously",
      "Runs collaborative sessions where people talk over the model"
    ],
    specs: { "Release": "16 Dec 2026", "Mode": "Full duplex", "Access": "API", "Video": "1 FPS camera/screen" }
  }),
  entry({
    id: 81, name: "Cohere Transcribe 2", org: "Cohere", type: "speech", icon: "📝", accent: "#00f5c4",
    status: "current", access: "open-weight", year: 2026,
    desc: "Cohere's December 2026 open-weight speech recognition models. The 2B and Nano checkpoints cover 14 languages with word-level timestamps under Apache 2.0.",
    useTags: ["ASR", "Open-weight", "Timestamps", "On-prem", "Subtitles"],
    useCases: [
      "Self-hosts transcription for regulated call centers",
      "Adds word-level timestamps to subtitle pipelines",
      "Detects language before routing audio to downstream tools",
      "Runs the Nano model on smaller machines",
      "Keeps meeting audio inside a private network"
    ],
    specs: { "Release": "7 Dec 2026", "Params": "2B / 450M Nano", "Access": "Open-weight", "License": "Apache 2.0" }
  }),

  // MUSIC
  entry({
    id: 15, name: "MusicGen", org: "Meta AI", type: "music", icon: "🎵", accent: "#ff6b6b",
    status: "legacy", access: "open-weight", year: 2023,
    desc: "Meta's 2023 open music generation model for text and melody conditioning. Later commercial and Google music models superseded it for full songs.",
    useTags: ["Background Music", "Game Audio", "Film Scoring", "Advertising", "Royalty-free"],
    useCases: [
      "Game developers created adaptive procedural soundtracks",
      "Indie filmmakers generated royalty-free scores",
      "Creators produced unique background tracks",
      "Agencies generated custom jingles on demand",
      "Meditation apps created ambient soundscapes"
    ],
    specs: { "Release": "2023", "Output": "Stereo Audio", "Access": "Open-weight", "Control": "Text+Melody" }
  }),
  entry({
    id: 16, name: "Suno AI", org: "Suno", type: "music", icon: "🎤", accent: "#ffd166",
    status: "legacy", access: "app", year: 2024,
    desc: "Suno's earlier full-song generator. Suno v6.1 is the current music model in this catalog.",
    useTags: ["Song Creation", "Education", "Marketing", "Personalization", "Therapy"],
    useCases: [
      "Anyone could make a complete song without musical training",
      "Teachers created custom educational songs",
      "Brands generated anthems in minutes",
      "Greeting platforms personalized songs for occasions",
      "Music therapy apps created personalized tracks"
    ],
    specs: { "Release": "2024", "Output": "Full songs w/ vocals", "Access": "App", "Duration": "2-4 min" }
  }),
  entry({
    id: 82, name: "Suno v6.1", org: "Suno", type: "music", icon: "🎤", accent: "#ffd166",
    status: "current", access: "app", year: 2026,
    desc: "Suno's December 2026 song model. Clearer vocals and instruments, stronger prompt and MIDI following, plus a v6.1-wild variant for more variety.",
    useTags: ["Songs", "Vocals", "MIDI", "Stems", "Creators"],
    useCases: [
      "Songwriters iterate full tracks with vocals from a prompt",
      "Producers steer arrangement with MIDI input",
      "Creators export cleaner stems for later mixing",
      "Marketers generate campaign songs quickly",
      "The wild variant explores less predictable styles"
    ],
    specs: { "Release": "14 Dec 2026", "Access": "App", "Variants": "v6.1 / v6.1-wild", "Output": "Full songs" }
  }),
  entry({
    id: 83, name: "Lyria 4", org: "Google DeepMind", type: "music", icon: "🎶", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "Google's December 2026 music model on the Gemini API. Generates 48 kHz stereo songs from about 45 seconds to 5 minutes, with stem edits and audio references.",
    useTags: ["Music API", "Stems", "Editing", "References", "Watermarking"],
    useCases: [
      "Apps generate licensed-style background music through an API",
      "Editors swap genre or revise a single stem",
      "Creators condition a track on an instrumental reference",
      "Games request adaptive cues of a chosen length",
      "Outputs carry SynthID and C2PA provenance metadata"
    ],
    specs: { "Release": "15 Dec 2026", "Output": "48 kHz stereo", "Access": "API", "Length": "45s to 5 min" }
  }),

  // IMAGE GENERATION
  entry({
    id: 17, name: "DALL-E 3", org: "OpenAI", type: "image-gen", icon: "🎨", accent: "#10a37f",
    status: "legacy", access: "api", year: 2023,
    desc: "OpenAI's 2023 text-to-image model. GPT Image 2.6 is the current OpenAI image family.",
    useTags: ["Marketing Visuals", "Book Illustration", "Concept Art", "Product Mockups", "Social Media"],
    useCases: [
      "Marketing teams generated campaign visuals in minutes",
      "Authors illustrated self-published books",
      "Architects created concept visualizations",
      "Game designers prototyped character art",
      "Social media managers created daily graphics"
    ],
    specs: { "Release": "2023", "Resolution": "1024x1024", "Access": "API + ChatGPT", "Style": "Photorealistic+Art" }
  }),
  entry({
    id: 18, name: "Stable Diffusion 3", org: "Stability AI", type: "image-gen", icon: "🌊", accent: "#7c6fff",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "Stability AI's 2024 image model for local generation and community fine-tunes. Later image systems replaced it as the default open stack.",
    useTags: ["Local Generation", "Fine-tuning", "Custom Models", "Fashion", "Architecture"],
    useCases: [
      "Fashion designers visualized clothing lines",
      "Interior designers showed photorealistic room mockups",
      "Privacy-first image generation without cloud APIs",
      "Artists trained fine-tunes on personal styles",
      "Game studios batch-generated texture variations"
    ],
    specs: { "Release": "2024", "Access": "Open-weight", "Resolution": "Up to 2MP", "Customization": "Full" }
  }),
  entry({
    id: 19, name: "Midjourney v6", org: "Midjourney", type: "image-gen", icon: "✨", accent: "#ff6b6b",
    status: "legacy", access: "app", year: 2024,
    desc: "Midjourney's 2024 aesthetic image model. Version 9 became the default on 9 December 2026.",
    useTags: ["Fine Art", "Album Covers", "Editorial", "Concept Boards", "Luxury Brands"],
    useCases: [
      "Musicians generated album artwork",
      "Magazine editors created editorial fashion imagery",
      "Creative directors produced mood boards",
      "Tattoo artists designed custom concepts",
      "Book cover designers produced options quickly"
    ],
    specs: { "Release": "2024", "Access": "App", "Aesthetic": "Premium Art", "Control": "Style Refs" }
  }),
  entry({
    id: 20, name: "Flux.1", org: "Black Forest Labs", type: "image-gen", icon: "⚗️", accent: "#00f5c4",
    status: "legacy", access: "open-weight", year: 2024,
    desc: "Black Forest Labs' 2024 flow-based image model. FLUX 3.1 is the current generation in this catalog.",
    useTags: ["Photorealism", "Text in Images", "Product Photography", "Portraits", "Open Source"],
    useCases: [
      "E-commerce brands generated product photos",
      "Photographers created impossible compositions",
      "Designers embedded legible text in images",
      "Creators made photorealistic virtual backgrounds",
      "Real estate agents visualized renovated interiors"
    ],
    specs: { "Release": "2024", "Access": "Open-weight + API", "Variants": "Schnell/Dev/Pro", "Text": "Strong" }
  }),
  entry({
    id: 67, name: "GPT Image 2.6", org: "OpenAI", type: "image-gen", icon: "🎨", accent: "#10a37f",
    status: "current", access: "api", year: 2026,
    desc: "OpenAI's November 2026 image family. Sunburst targets detailed work and Flare targets fast iteration, with edits from up to 16 reference images.",
    useTags: ["Editing", "Text in Images", "References", "API", "High Resolution"],
    useCases: [
      "Designers combine many reference images into one edit",
      "Marketers generate posters with dense, legible type",
      "Product teams iterate mockups with markup-guided edits",
      "Publishers output large images up to 3840 pixels",
      "Apps request transparent backgrounds, SVG, or animated GIF"
    ],
    specs: { "Release": "4 Nov 2026", "Access": "API", "Refs": "Up to 16 images", "Max": "3840px" }
  }),
  entry({
    id: 68, name: "MAI-Image-2.7", org: "Microsoft", type: "image-gen", icon: "🖼️", accent: "#0078d4",
    status: "current", access: "api", year: 2026,
    desc: "Microsoft AI's November 2026 generation and editing model, in preview on Microsoft Foundry, with a faster Flash variant.",
    useTags: ["Editing", "Enterprise", "Foundry", "References", "Preview"],
    useCases: [
      "Enterprises generate and edit images inside Microsoft Foundry",
      "Design teams revise product shots with reference images",
      "Marketing ops batch campaign variants",
      "Internal tools call the Flash model for cheaper drafts",
      "Brand teams keep edits close to existing visual systems"
    ],
    specs: { "Release": "17 Nov 2026", "Access": "API", "Platform": "Microsoft Foundry", "Refs": "Up to 5" }
  }),
  entry({
    id: 69, name: "Midjourney V9", org: "Midjourney", type: "image-gen", icon: "✨", accent: "#ff6b6b",
    status: "current", access: "app", year: 2026,
    desc: "Midjourney's default model since 9 December 2026. Follows longer prompts, adds Thinking mode, a 4K upscaler, and one-direction tiling.",
    useTags: ["Art Direction", "4K", "Thinking Mode", "Text", "Subscription"],
    useCases: [
      "Artists write much longer prompts than earlier versions allowed",
      "Studios upscale selected frames to 4096 pixels",
      "Designers use Thinking mode for more deliberate compositions",
      "Pattern makers tile a texture in one direction only",
      "Editors keep faces more consistent with the updated edit model"
    ],
    specs: { "Release": "9 Dec 2026", "Access": "App", "Upscale": "4K", "Prompt": "4× longer than V8.2" }
  }),
  entry({
    id: 70, name: "Nano Banana 3", org: "Google DeepMind", type: "image-gen", icon: "🍌", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "Google's December 2026 image model. Focused on layered editing: isolate an object, keep the rest of the scene, and work with many reference images.",
    useTags: ["Layered Editing", "Object Isolation", "References", "API", "Low Cost"],
    useCases: [
      "Editors change one object while the background stays intact",
      "Designers split an image into background, object, and text layers",
      "Shops recolor products by hex code",
      "Apps request transparent backgrounds or SVG output",
      "Teams generate 1K drafts and upscale selected frames to 8K"
    ],
    specs: { "Release": "8 Dec 2026", "Access": "API", "Price": "$0.0336 at 1K", "Edit": "Layers + isolation" }
  }),
  entry({
    id: 71, name: "Muse Image 2", org: "Meta AI", type: "image-gen", icon: "🖼️", accent: "#1877f2",
    status: "current", access: "api", year: 2026,
    desc: "Meta's December 2026 image model. Generates and edits from text and up to 10 input images, with consistent people, products, and lettering.",
    useTags: ["Editing", "Consistency", "Low Cost", "API", "Video Refs"],
    useCases: [
      "Creators keep a character recognizable across new scenes",
      "Shops generate product photos with clean lettering",
      "Teams combine several references into one composition",
      "Video pipelines make first frames for Muse Video 2",
      "Apps request a wide range of aspect ratios"
    ],
    specs: { "Release": "16 Dec 2026", "Access": "API", "Price": "$0.01 / image", "Inputs": "Up to 10 images" }
  }),
  entry({
    id: 72, name: "FLUX 3.1", org: "Black Forest Labs", type: "image-gen", icon: "⚗️", accent: "#00f5c4",
    status: "current", access: "api", year: 2026,
    desc: "Black Forest Labs' December 2026 image model. Fast and Quality tiers support edits, up to 10 references, and bounding-box layout control up to 4K.",
    useTags: ["Photorealism", "Layout Control", "References", "API", "4K"],
    useCases: [
      "Designers place subjects with bounding boxes before generating",
      "Studios choose Fast drafts or Quality finals",
      "Product teams edit shots with multiple references",
      "Publishers render large images up to 4K",
      "Apps keep a photographic look with stronger prompt control"
    ],
    specs: { "Release": "3 Dec 2026", "Access": "API", "Tiers": "Fast / Quality", "Refs": "Up to 10" }
  }),

  // VIDEO GENERATION
  entry({
    id: 22, name: "Runway Gen-3", org: "Runway", type: "video-gen", icon: "🎞️", accent: "#7c6fff",
    status: "legacy", access: "api", year: 2024,
    desc: "Runway's 2024 professional video model. Gen-4.5 is the current Runway generation in this catalog.",
    useTags: ["VFX", "Post-Production", "Motion Graphics", "Ad Production", "Content"],
    useCases: [
      "Studios used it for digital doubles and VFX shots",
      "Editors performed AI inpainting and background replacement",
      "Music video directors created surreal effects",
      "News studios generated illustrative b-roll",
      "Startups produced product demo videos"
    ],
    specs: { "Release": "2024", "Access": "API + Web", "Control": "Motion Brush", "Integration": "Adobe Suite" }
  }),
  entry({
    id: 23, name: "Kling AI", org: "Kuaishou", type: "video-gen", icon: "📽️", accent: "#ff6b6b",
    status: "legacy", access: "api", year: 2024,
    desc: "Kuaishou's earlier Kling video models. Kling 4.0 is the current generation, with longer clips and keyframe control.",
    useTags: ["Long Videos", "Physics Simulation", "Social Video", "Character Motion", "Storytelling"],
    useCases: [
      "Created short films from text descriptions",
      "Animated human characters for storytelling",
      "Produced social video at large scale",
      "Made e-learning clips without production teams",
      "Fashion brands animated clothing in motion"
    ],
    specs: { "Release": "2024", "Duration": "Up to 2min", "Access": "Web + API", "Physics": "Advanced" }
  }),
  entry({
    id: 46, name: "Stable Video Diffusion", org: "Stability AI", type: "video-gen", icon: "🎥", accent: "#7c6fff",
    status: "legacy", access: "open-weight", year: 2023,
    desc: "Stability AI's 2023 open image-to-video model for short clips from still images.",
    useTags: ["Product Animation", "Social Media", "E-commerce", "Cinemagraphs", "NFT"],
    useCases: [
      "E-commerce platforms animated product photos",
      "Creators turned artwork into video loops",
      "Fashion brands brought lookbook photos to life",
      "Photographers created cinemagraph effects",
      "Artists animated paintings for digital collections"
    ],
    specs: { "Release": "2023", "Access": "Open-weight", "Input": "Image", "Output": "Video clips" }
  }),
  entry({
    id: 73, name: "Kling 4.0", org: "Kuaishou", type: "video-gen", icon: "📽️", accent: "#ff6b6b",
    status: "current", access: "api", year: 2026,
    desc: "Kuaishou's current video model. Generates clips up to 30 seconds at 1080p with native audio, keyframes, and up to 10 image references.",
    useTags: ["Keyframes", "1080p", "Native Audio", "30s Clips", "References"],
    useCases: [
      "Directors lock first, middle, and last frames for a shot",
      "Editors revise an existing clip instead of regenerating it",
      "Social teams produce composed, stable camera moves",
      "Brands keep a product consistent across references",
      "A Flash variant covers cheaper 720p drafts"
    ],
    specs: { "Release": "2026", "Duration": "Up to 30s", "Access": "API", "Resolution": "1080p" }
  }),
  entry({
    id: 74, name: "Gemini Omni Flash", org: "Google DeepMind", type: "video-gen", icon: "💫", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "Google's current short-form video model. Generates, edits, and extends clips from references and keyframes, with output up to 4K.",
    useTags: ["4K", "Editing", "Keyframes", "Close-ups", "API"],
    useCases: [
      "Creators generate 3 to 15 second shots from a prompt or still",
      "Editors extend a clip while keeping the subject consistent",
      "Product videos use detailed push-ins and close-ups",
      "Teams pass start and end frames for tighter control",
      "Developers call the model from the Gemini video stack"
    ],
    specs: { "Release": "2026", "Duration": "3-15s", "Access": "API", "Resolution": "Up to 4K" }
  }),
  entry({
    id: 75, name: "Seedance 2.5", org: "ByteDance", type: "video-gen", icon: "🌱", accent: "#3dd6c6",
    status: "current", access: "api", year: 2026,
    desc: "ByteDance's current video model. Single takes up to 30 seconds at 4K, with audio and up to 16 reference images.",
    useTags: ["4K", "Long Takes", "References", "Audio", "Motion"],
    useCases: [
      "Studios build multi-shot scenes from many references",
      "Ads keep hands, lighting, and products stable through a take",
      "Creators generate longer clips without stitching as often",
      "Editors set start and end frames for a planned move",
      "Teams pay more per second for higher reference control"
    ],
    specs: { "Release": "2026", "Duration": "4-30s", "Access": "API", "Resolution": "Up to 4K" }
  }),
  entry({
    id: 76, name: "Wan 3.0", org: "Alibaba", type: "video-gen", icon: "🌊", accent: "#ff6a00",
    status: "current", access: "api", year: 2026,
    desc: "Alibaba's current video model. Long single takes with audio, image and video references, and a lower cost per second than several rivals.",
    useTags: ["Long Takes", "Value", "Audio", "References", "Characters"],
    useCases: [
      "Creators generate 30-second takes with native sound",
      "Teams keep a character consistent across a longer clip",
      "Social pipelines produce volume at a lower credit cost",
      "Editors condition a shot on image, video, or audio references",
      "Studios use it when budget matters more than 4K output"
    ],
    specs: { "Release": "2026", "Duration": "2-30s", "Access": "API", "Resolution": "720p" }
  }),
  entry({
    id: 77, name: "Runway Gen-4.5", org: "Runway", type: "video-gen", icon: "🎞️", accent: "#7c6fff",
    status: "current", access: "api", year: 2026,
    desc: "Runway's current in-house video model for 2 to 10 second cinematic clips from text or a first-frame image.",
    useTags: ["Cinematic", "First Frame", "Mood", "API", "Post"],
    useCases: [
      "Directors generate several camera moves from one approved still",
      "Editors settle individual shots before a cut",
      "Music videos lean on stylized lighting and composition",
      "Agencies produce short cinematic inserts",
      "Teams use Runway's API or web tools for shot exploration"
    ],
    specs: { "Release": "2026", "Duration": "2-10s", "Access": "API + Web", "Input": "Text or first frame" }
  }),
  entry({
    id: 78, name: "Muse Video 2", org: "Meta AI", type: "video-gen", icon: "🎬", accent: "#1877f2",
    status: "current", access: "api", year: 2026,
    desc: "Meta's December 2026 video model. Makes 4 to 30 second clips at 720p, accepts up to 16 references, and pairs with Muse Image 2.",
    useTags: ["Low Cost", "References", "30s Clips", "API", "Image Pairing"],
    useCases: [
      "Creators animate a Muse Image 2 still into a short clip",
      "Teams keep a character consistent with many references",
      "Social pipelines generate volume at a low per-second price",
      "Product demos start from a first-frame image",
      "Developers call video generation through the Meta Model API"
    ],
    specs: { "Release": "16 Dec 2026", "Duration": "4-30s", "Access": "API", "Price": "$0.08 / second" }
  }),

  // CODE AI
  entry({
    id: 24, name: "GitHub Copilot", org: "GitHub", type: "code", icon: "💻", accent: "#ffd166",
    status: "current", access: "app", year: 2021,
    desc: "GitHub's coding assistant, now spanning IDE agent mode, CLI, cloud agent, and code review, with a wide model catalog and credit-based usage.",
    useTags: ["IDE Integration", "Code Completion", "Cloud Agent", "Review", "CLI"],
    useCases: [
      "Developers complete and edit code inside the editor",
      "Cloud agents open pull requests while the team is away",
      "Review tools comment on diffs before a human pass",
      "CLI sessions handle shell and repository tasks",
      "Enterprises apply policy and pooled usage across seats"
    ],
    specs: { "Release": "2021", "Access": "Subscription", "Surfaces": "IDE, CLI, cloud", "Models": "Multi-vendor" }
  }),
  entry({
    id: 25, name: "Cursor", org: "Anysphere", type: "code", icon: "🖱️", accent: "#00f5c4",
    status: "current", access: "app", year: 2023,
    desc: "AI-native code editor with whole-codebase context, agent mode, CLI, and cloud agents. Current plans include Grok and Composer models, with other models at API cost.",
    useTags: ["Full Codebase AI", "Agent Mode", "Debugging", "Cloud Agents", "IDE"],
    useCases: [
      "Edits multiple files from one natural language request",
      "Locates and fixes bugs across a repository",
      "Runs background cloud agents on longer tasks",
      "Reviews changes with Bugbot before merge",
      "Lets teams bring third-party models when needed"
    ],
    specs: { "Release": "2023", "Access": "Subscription", "Type": "IDE", "Models": "Grok / Composer + others" }
  }),
  entry({
    id: 26, name: "AlphaCode 2", org: "Google DeepMind", type: "code", icon: "🏆", accent: "#4285f4",
    status: "legacy", access: "api", year: 2023,
    desc: "DeepMind's 2023 competition programming system. Current coding work has moved to Gemini models and tools such as Antigravity.",
    useTags: ["Competitive Programming", "Algorithms", "Interview Prep", "Research", "Optimization"],
    useCases: [
      "Competitive programmers used it as a contest sparring partner",
      "Engineers practiced algorithmic interview questions",
      "Researchers explored computational problem solving",
      "Educators generated challenging problem sets",
      "Optimization experiments informed later coding agents"
    ],
    specs: { "Release": "2023", "Benchmark": "Top 15% Codeforces", "Access": "Research", "Focus": "Algorithms" }
  }),
  entry({
    id: 50, name: "Claude Code", org: "Anthropic", type: "code", icon: "🖥️", accent: "#7c6fff",
    status: "current", access: "app", year: 2025,
    desc: "Anthropic's agentic coding tool for the terminal, IDE, desktop, and cloud. Uses Claude models, including Opus 5.6, to edit repositories and run commands.",
    useTags: ["Terminal AI", "Agentic Coding", "MCP", "Refactoring", "DevOps"],
    useCases: [
      "Understands and modifies large codebases from the command line",
      "Writes features with tests and documentation",
      "Automates scripts, CI configs, and deployment tasks",
      "Reviews pull requests and suggests follow-up changes",
      "Extends through MCP servers, hooks, and project rules"
    ],
    specs: { "Release": "2025", "Access": "Subscription", "Models": "Claude only", "Surfaces": "CLI, IDE, cloud" }
  }),
  entry({
    id: 84, name: "OpenAI Codex", org: "OpenAI", type: "code", icon: "⌨️", accent: "#10a37f",
    status: "current", access: "app", year: 2025,
    desc: "OpenAI's coding agent across CLI, IDE, desktop, and cloud tasks. The CLI is open source; the product uses GPT-6 models and ChatGPT plan allowances.",
    useTags: ["CLI", "Cloud Tasks", "Open CLI", "GPT-6", "Agents"],
    useCases: [
      "Developers run sandboxed coding sessions in the terminal",
      "Cloud tasks continue work after the laptop is closed",
      "Teams review Codex pull requests in GitHub",
      "IDE extensions bring the same agent into the editor",
      "Local models can be attached through Ollama or LM Studio"
    ],
    specs: { "Release": "2025", "Access": "ChatGPT plan", "CLI": "Apache 2.0", "Models": "GPT-6 family" }
  }),
  entry({
    id: 85, name: "Google Antigravity", org: "Google", type: "code", icon: "🛰️", accent: "#4285f4",
    status: "current", access: "app", year: 2026,
    desc: "Google's agent-first coding app and CLI. Uses Gemini 4 models such as Helium and Neon, and replaced Gemini CLI for individual users in 2026.",
    useTags: ["Agent IDE", "Gemini 4", "CLI", "Parallel Agents", "Google AI Pro"],
    useCases: [
      "Developers run parallel agents from a desktop command center",
      "CLI sessions replace earlier Gemini CLI workflows",
      "Paid plans can add Claude models beside Gemini",
      "Teams debug repositories with Neon or Helium",
      "Enterprise users connect Antigravity to Gemini for business"
    ],
    specs: { "Release": "2026", "Access": "Google AI plan", "Models": "Gemini 4", "Surfaces": "Desktop + CLI" }
  }),

  // AI AGENTS
  entry({
    id: 27, name: "Devin", org: "Cognition AI", type: "agents", icon: "🤖", accent: "#ff6b6b",
    status: "current", access: "app", year: 2024,
    desc: "Cognition's software agent. Current Devin runs as a cloud engineer and Devin Desktop, taking multi-hour programming tasks with a broad model catalog.",
    useTags: ["Autonomous Coding", "Cloud Agent", "Bug Fixing", "Desktop", "PRs"],
    useCases: [
      "Takes a ticket and returns a pull request for review",
      "Migrates services and updates dependencies across repos",
      "Uses Devin Desktop for interactive local sessions",
      "Runs longer tasks in Cognition's cloud environment",
      "Connects to team tools for issue and code context"
    ],
    specs: { "Release": "2024", "Access": "Subscription", "Type": "AI Agent", "Surfaces": "Cloud + Desktop" }
  }),
  entry({
    id: 41, name: "AutoGPT", org: "Significant Gravitas", type: "agents", icon: "🔄", accent: "#ffa500",
    status: "current", access: "open-weight", year: 2023,
    desc: "Open-source autonomous agent that chains LLM calls with tools to complete multi-step tasks. Filed here with other agents rather than under LLMs.",
    useTags: ["Research Automation", "Market Analysis", "Content Pipeline", "Coding Tasks", "Lead Gen"],
    useCases: [
      "Researches and drafts competitive intelligence reports",
      "Runs content pipelines from topic to published post",
      "Writes and debugs code from feature descriptions",
      "Collects leads and drafts outreach",
      "Browses the web, then synthesizes findings"
    ],
    specs: { "Release": "2023", "Type": "LLM Agent", "Access": "Open-weight", "Tools": "Web, File, Code" }
  }),

  // WORLD MODELS
  entry({
    id: 98, name: "Genie 4", org: "Google DeepMind", type: "world-models", icon: "🌍", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "DeepMind's October 2026 real-time world model. Generates interactive 720p worlds at 24 fps with native sound, steerable by text during a session of up to 120 seconds.",
    useTags: ["Interactive Worlds", "Real-time", "Audio", "Simulation", "API"],
    useCases: [
      "Players explore a generated world and change it mid-session",
      "Designers prototype game spaces from a text prompt or image",
      "Researchers study interactive simulation with sound",
      "Ultra subscribers use Project Genie; developers use the Gemini API",
      "Sessions stay most coherent in the first 45 to 90 seconds"
    ],
    specs: { "Release": "27 Oct 2026", "Output": "720p / 24 fps", "Access": "API + Project Genie", "Session": "Up to 120s" }
  }),
  entry({
    id: 99, name: "Atlas", org: "World Labs", type: "world-models", icon: "🗺️", accent: "#7c6fff",
    status: "current", access: "api", year: 2026,
    desc: "World Labs' September 2026 omni world model. Generates up to a minute of 1440p video plus 3D splats and point clouds. Marble is scheduled to retire on 8 January 2027.",
    useTags: ["3D Worlds", "Splats", "Video", "Reconstruction", "Spatial AI"],
    useCases: [
      "Studios generate camera-controlled video of a scene",
      "Teams reconstruct a real place as splats and point clouds",
      "Game and media tools import persistent 3D spaces",
      "Developers use the Atlas API rather than the retiring Marble API",
      "Designers iterate on explorable environments"
    ],
    specs: { "Release": "1 Sep 2026", "Output": "1440p video + 3D", "Access": "API", "Length": "Up to 1 min" }
  }),
  entry({
    id: 100, name: "Cosmos 3", org: "NVIDIA", type: "world-models", icon: "🪐", accent: "#76b900",
    status: "current", access: "open-weight", year: 2026,
    desc: "NVIDIA's May 2026 open world-model family for physical AI. Understands and generates text, images, video, audio, and action sequences for robots and vehicles.",
    useTags: ["Physical AI", "Robotics", "Open-weight", "Simulation", "Actions"],
    useCases: [
      "Robot teams generate training rollouts before real-world trials",
      "Vehicle programs simulate future driving scenes",
      "Labs download 4B, 16B, or 64B checkpoints",
      "Vision agents predict the next state of a scene",
      "Physical AI stacks pair Cosmos with robot policies"
    ],
    specs: { "Release": "31 May 2026", "Sizes": "4B / 16B / 64B", "Access": "Open-weight", "License": "OpenMDW 1.1" }
  }),
  entry({
    id: 101, name: "V-JEPA 2", org: "Meta AI", type: "world-models", icon: "📹", accent: "#1877f2",
    status: "current", access: "open-weight", year: 2025,
    desc: "Meta's video world model that predicts in latent space rather than pixels. Used for understanding, forecasting, and robot planning; V-JEPA 2.1 followed in March 2026.",
    useTags: ["Latent Prediction", "Robot Planning", "Video", "Open-weight", "JEPA"],
    useCases: [
      "Robots plan pick-and-place without rendering full video",
      "Researchers forecast motion from short clips",
      "Labs fine-tune on a small amount of robot video",
      "Perception stacks use the encoder for video understanding",
      "Teams compare latent planning against pixel world models"
    ],
    specs: { "Release": "Jun 2025", "Access": "Open-weight", "License": "MIT", "Sizes": "300M to 1B+" }
  }),

  // SMALL / ON-DEVICE
  entry({
    id: 102, name: "Qwen3.5 4B", org: "Alibaba", type: "on-device", icon: "📱", accent: "#ff6a00",
    status: "current", access: "open-weight", year: 2026,
    desc: "Alibaba's compact Qwen3.5 model for phones and laptops. Accepts text, image, and video, with a 262K context window and a small 4-bit download.",
    useTags: ["On-device", "Vision", "Long Context", "Apache 2.0", "Phones"],
    useCases: [
      "Photo analysis runs locally on an 8 GB phone",
      "Offline assistants answer without sending data to the cloud",
      "Laptop apps keep a long context for notes and code",
      "Developers ship Apache-licensed weights in consumer products",
      "Edge tools combine text and image input in one small model"
    ],
    specs: { "Release": "2026", "Params": "4B", "Context": "262K tokens", "Access": "Open-weight" }
  }),
  entry({
    id: 103, name: "Gemma 4 E4B", org: "Google DeepMind", type: "on-device", icon: "💠", accent: "#4285f4",
    status: "current", access: "open-weight", year: 2026,
    desc: "Google's on-device Gemma 4 model with 4.5B effective parameters. Native text, image, and audio input, aimed at phones, Raspberry Pi, and other edge devices.",
    useTags: ["On-device", "Audio Input", "Mobile", "Apache 2.0", "Edge"],
    useCases: [
      "Voice apps use native audio input on the device",
      "Pixel and Android features run offline with low latency",
      "IoT boards run a multimodal model without a server",
      "Tool-calling agents use Gemma's function-call tokens",
      "Privacy-sensitive apps keep prompts on the phone"
    ],
    specs: { "Release": "2 Apr 2026", "Params": "4.5B effective", "Context": "128K tokens", "Access": "Open-weight" }
  }),
  entry({
    id: 104, name: "Phi-4 Mini", org: "Microsoft", type: "on-device", icon: "🪟", accent: "#0078d4",
    status: "current", access: "open-weight", year: 2025,
    desc: "Microsoft's 3.8B small language model for local and mobile use. MIT-licensed, fast on modest hardware, and strong on math relative to its size.",
    useTags: ["On-device", "MIT License", "Math", "Low Latency", "Offline"],
    useCases: [
      "Phones run an offline assistant with a small download",
      "Windows and edge apps keep inference local",
      "Students use a compact model for math practice",
      "ONNX pipelines deploy Phi-4 Mini on CPU devices",
      "Enterprises process sensitive text without a cloud call"
    ],
    specs: { "Release": "2025", "Params": "3.8B", "Context": "128K tokens", "Access": "Open-weight" }
  }),

  // EMBEDDINGS
  entry({
    id: 105, name: "Qwen3-Embedding", org: "Alibaba", type: "embeddings", icon: "🧬", accent: "#ff6a00",
    status: "current", access: "open-weight", year: 2025,
    desc: "Alibaba's open embedding family in 0.6B, 4B, and 8B sizes. 32K context, Matryoshka dimensions, 100+ languages, and a matching Qwen3-Reranker.",
    useTags: ["RAG", "Multilingual", "Reranking", "Open-weight", "Search"],
    useCases: [
      "Self-hosted RAG indexes documents in many languages",
      "Teams shrink vectors with Matryoshka truncation",
      "Search stacks pair the embedder with Qwen3-Reranker",
      "Code search uses the same family for repository retrieval",
      "Private corpora stay on owned hardware"
    ],
    specs: { "Release": "Jun 2025", "Sizes": "0.6B / 4B / 8B", "Context": "32K tokens", "Access": "Open-weight" }
  }),
  entry({
    id: 106, name: "voyage-4", org: "Voyage AI", type: "embeddings", icon: "🧭", accent: "#1464ff",
    status: "current", access: "api", year: 2026,
    desc: "Voyage AI's January 2026 embedding family, including large, base, lite, and an open-weight nano model in one shared space. Built for retrieval and MongoDB Atlas.",
    useTags: ["RAG", "API", "Retrieval", "MongoDB", "Asymmetric Search"],
    useCases: [
      "Indexes documents with voyage-4-large and queries with a smaller model",
      "Powers retrieval inside MongoDB Atlas",
      "Supports 32K-token chunks for long documents",
      "Offers int8 and binary vectors to cut storage",
      "Pairs with Voyage rerankers on the hosted API"
    ],
    specs: { "Release": "15 Jan 2026", "Context": "32K tokens", "Dims": "1024 default", "Access": "API" }
  }),
  entry({
    id: 107, name: "bge-m3", org: "BAAI", type: "embeddings", icon: "📚", accent: "#00f5c4",
    status: "current", access: "open-weight", year: 2024,
    desc: "BAAI's multilingual embedding model. One pass returns dense, sparse, and multi-vector outputs for hybrid retrieval, often paired with bge-reranker-v2-m3.",
    useTags: ["Hybrid Search", "Multilingual", "Sparse", "Open-weight", "Reranking"],
    useCases: [
      "On-prem search combines keyword and vector retrieval",
      "Multilingual knowledge bases share one encoder",
      "Teams store 1024-dimension dense vectors plus sparse weights",
      "Rerankers rescore the top hits after the first retrieval",
      "MIT licensing keeps commercial self-hosting straightforward"
    ],
    specs: { "Release": "2024", "Params": "568M", "Context": "8192 tokens", "Access": "Open-weight" }
  }),

  // ROBOTICS
  entry({
    id: 30, name: "RT-2", org: "Google DeepMind", type: "robotics", icon: "🦾", accent: "#ffd166",
    status: "legacy", access: "api", year: 2023,
    desc: "Robotics Transformer 2 mapped language and vision to robot actions. Gemini Robotics 2.5 is the current DeepMind VLA in this catalog.",
    useTags: ["Manufacturing", "Warehouse", "Home Robots", "Healthcare", "Agriculture"],
    useCases: [
      "Assembly robots followed verbal instructions",
      "Warehouse bots picked items from language orders",
      "Home robots responded to household commands",
      "Hospital robots delivered medications",
      "Agricultural robots harvested from task descriptions"
    ],
    specs: { "Release": "2023", "Type": "Vision-Language-Action", "Access": "Research", "Input": "Language+Vision" }
  }),
  entry({
    id: 31, name: "Figure 02", org: "Figure AI", type: "robotics", icon: "🚶", accent: "#7c6fff",
    status: "legacy", access: "app", year: 2024,
    desc: "Figure's 2024 general-purpose humanoid. Helix 2.5 is the current Figure control model in this catalog.",
    useTags: ["Manufacturing", "Logistics", "Hazardous Environments", "Elderly Care", "Construction"],
    useCases: [
      "BMW deployed humanoids for assembly tasks",
      "Handled materials in environments unsafe for humans",
      "Explored elderly care assistance",
      "Moved materials on construction sites",
      "Supported warehouse fulfillment trials"
    ],
    specs: { "Release": "2024", "Type": "Humanoid Robot", "Height": "5'6\"", "Speed": "1.2 m/s" }
  }),
  entry({
    id: 32, name: "Spot", org: "Boston Dynamics", type: "robotics", icon: "🐕", accent: "#ff6b6b",
    status: "current", access: "app", year: 2020,
    desc: "Agile quadruped robot with AI-powered navigation, inspection, and manipulation for real-world deployment.",
    useTags: ["Industrial Inspection", "Construction", "Public Safety", "Energy", "Mining"],
    useCases: [
      "Oil and gas platforms use Spot for hazardous site inspections",
      "Construction sites track progress and detect safety issues",
      "Public safety teams use it for reconnaissance",
      "Nuclear plants inspect radioactive areas remotely",
      "Utility companies patrol pipelines and infrastructure"
    ],
    specs: { "Release": "2020", "Type": "Quadruped", "Battery": "90 min", "Payload": "14 kg" }
  }),
  entry({
    id: 90, name: "Gemini Robotics 2.5", org: "Google DeepMind", type: "robotics", icon: "🦾", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "DeepMind's November 2026 vision-language-action model. Tested on 200+ tasks, with partner deployments including Apptronik Apollo 2 on Mercedes-Benz lines.",
    useTags: ["VLA", "Dexterity", "Humanoids", "Factories", "Safety"],
    useCases: [
      "Humanoids kit automotive parts on a live production line",
      "Robots use everyday tools and handle flexible objects",
      "Partners adapt one model across grippers and humanoid hands",
      "Safety steerability limits unsafe physical actions",
      "Research teams evaluate dexterity across a wide task set"
    ],
    specs: { "Release": "10 Nov 2026", "Type": "VLA", "Access": "Partner API", "Tasks": "200+" }
  }),
  entry({
    id: 91, name: "GR00T N1.7", org: "NVIDIA", type: "robotics", icon: "🟢", accent: "#76b900",
    status: "current", access: "open-weight", year: 2026,
    desc: "NVIDIA's April 2026 open humanoid foundation model. A 3B vision-language-action system pretrained on large-scale human egocentric video, with commercial licensing.",
    useTags: ["Humanoids", "Open-weight", "Dexterity", "Factories", "Isaac"],
    useCases: [
      "Factories deploy commercially licensed humanoid policies",
      "Teams fine-tune GR00T for a specific robot body",
      "Dexterous hands assemble small parts",
      "Isaac workflows train and evaluate policies end to end",
      "Labs study scaling from human video to robot skill"
    ],
    specs: { "Release": "17 Apr 2026", "Params": "3B", "Access": "Open-weight", "Type": "VLA" }
  }),
  entry({
    id: 92, name: "π0.7", org: "Physical Intelligence", type: "robotics", icon: "🥧", accent: "#ff6b6b",
    status: "current", access: "api", year: 2026,
    desc: "Physical Intelligence's April 2026 generalist robot model. Follows new language commands and recombines skills for tasks that were not in the training set.",
    useTags: ["Generalist", "Language Coaching", "Dexterity", "Transfer", "Laundry"],
    useCases: [
      "A new robot folds laundry with no task-specific data",
      "Operators coach unseen appliances with language",
      "One policy covers many dexterous household tasks",
      "Labs compare generalist control with specialist models",
      "Partners evaluate compositional skill transfer"
    ],
    specs: { "Release": "16 Apr 2026", "Type": "Generalist VLA", "Access": "API / partners", "Focus": "Emergent skills" }
  }),
  entry({
    id: 93, name: "Helix 2.5", org: "Figure AI", type: "robotics", icon: "🏠", accent: "#7c6fff",
    status: "current", access: "app", year: 2026,
    desc: "Figure's September 2026 humanoid control model. Demonstrated zero-shot whole-body work in 30 unseen homes, including tidying, towel folding, and bed-making.",
    useTags: ["Humanoids", "Home Robots", "Whole Body", "Zero-shot", "Manipulation"],
    useCases: [
      "A humanoid enters a new home and starts household chores",
      "One foundation model covers locomotion and bimanual work",
      "Towel folding and bed-making transfer across unseen rooms",
      "Figure studies scaling from human behavior data",
      "Home pilots measure full-task success rather than partial credit"
    ],
    specs: { "Release": "17 Sep 2026", "Type": "Humanoid policy", "Access": "Figure robots", "Eval": "30 unseen homes" }
  }),

  // AUTONOMOUS DRIVING
  entry({
    id: 42, name: "Waymo Driver", org: "Waymo", type: "driving", icon: "🚗", accent: "#00aaff",
    status: "current", access: "app", year: 2020,
    desc: "Level 4 autonomous driving system fusing LiDAR, radar, and cameras with deep learning for commercial robotaxi operations.",
    useTags: ["Autonomous Driving", "Robotaxi", "Logistics", "Safety", "Urban Mobility"],
    useCases: [
      "Fully driverless commercial robotaxi service in multiple US cities",
      "Reduces accidents caused by human error on city roads",
      "Mobility for elderly and disabled riders",
      "Last-mile delivery without human drivers",
      "Data collection for urban traffic optimization"
    ],
    specs: { "Release": "2020", "Type": "Autonomous Vehicle", "Level": "Level 4", "Access": "Robotaxi app" }
  }),

  // SCIENCE
  entry({
    id: 33, name: "AlphaFold 3", org: "Google DeepMind", type: "science", icon: "🧬", accent: "#06d6a0",
    status: "current", access: "api", year: 2024,
    desc: "Predicts the 3D structure of proteins, DNA, RNA, and small molecules with atomic accuracy, supporting biology and drug discovery.",
    useTags: ["Drug Discovery", "Disease Research", "Genetics", "Vaccine Design", "Biotech"],
    useCases: [
      "Accelerates drug discovery by predicting protein-drug binding",
      "Researchers solve long-standing protein structure problems",
      "Vaccine development for infectious disease",
      "Understanding genetic mutations linked to cancer",
      "Designing novel enzymes for industrial biotechnology"
    ],
    specs: { "Release": "2024", "Accuracy": "Atomic level", "Access": "AlphaFold Server", "Coverage": "All biomolecules" }
  }),
  entry({
    id: 34, name: "GNoME", org: "Google DeepMind", type: "science", icon: "💎", accent: "#ffd166",
    status: "current", access: "api", year: 2023,
    desc: "Graph Networks for Materials Exploration discovered 2.2 million new crystal structures, expanding known stable materials.",
    useTags: ["Battery Research", "Superconductors", "Solar Cells", "Clean Energy", "Electronics"],
    useCases: [
      "Identifies new lithium-ion battery materials for EVs",
      "Discovers superconductor candidates",
      "Designs solar cell materials for higher efficiency",
      "Creates better semiconductors for electronics",
      "Finds thermoelectric materials for waste heat recovery"
    ],
    specs: { "Release": "2023", "Discoveries": "2.2M structures", "Access": "Research", "Type": "Graph Neural Net" }
  }),
  entry({
    id: 35, name: "GraphCast", org: "Google DeepMind", type: "science", icon: "🌤️", accent: "#4285f4",
    status: "legacy", access: "open-weight", year: 2023,
    desc: "DeepMind's 2023 weather model for 10-day global forecasts. WeatherNext 3 is the current Google weather system in this catalog.",
    useTags: ["Weather Forecasting", "Climate Research", "Disaster Warning", "Energy Grid", "Agriculture"],
    useCases: [
      "Meteorological agencies generated faster forecasts",
      "Early warning systems for hurricanes and severe weather",
      "Energy grids optimized renewable generation predictions",
      "Farmers planned planting with longer-range forecasts",
      "Shipping routes used sea-state forecasts"
    ],
    specs: { "Release": "2023", "Speed": "<60 seconds", "Horizon": "10 days", "Access": "Open-weight" }
  }),
  entry({
    id: 36, name: "Med-PaLM 2", org: "Google", type: "science", icon: "⚕️", accent: "#ff6b6b",
    status: "legacy", access: "api", year: 2023,
    desc: "Google's 2023 medical language model for clinical question answering. Later Gemini medical systems superseded it.",
    useTags: ["Clinical Decision", "Medical Education", "Patient Q&A", "Diagnostics", "EHR Analysis"],
    useCases: [
      "Physicians used it for differential diagnosis support",
      "Medical students practiced clinical reasoning",
      "Patients received plain-language explanations",
      "EHR systems extracted insights from clinical notes",
      "Hospitals flagged at-risk patients from records"
    ],
    specs: { "Release": "2023", "Benchmark": "Expert USMLE", "Access": "Cloud Research", "Type": "Medical LLM" }
  }),
  entry({
    id: 43, name: "AlphaGo / AlphaZero", org: "Google DeepMind", type: "science", icon: "⚫", accent: "#06d6a0",
    status: "legacy", access: "api", year: 2016,
    desc: "Reinforcement learning systems that mastered Go, Chess, and Shogi through self-play. Later science agents such as AlphaEvolve carry the search-and-improve idea into code.",
    useTags: ["Game Mastery", "Drug Discovery", "Chip Design", "Strategy AI", "Optimization"],
    useCases: [
      "Defeated world Go champions with superhuman RL",
      "Principles later informed protein structure prediction",
      "Chip design used related search methods",
      "Chess engines trained with AlphaZero techniques",
      "Operations research applied self-play style optimization"
    ],
    specs: { "Release": "2016/2017", "Type": "Reinforcement Learning", "Games": "Go, Chess, Shogi", "Access": "Research" }
  }),
  entry({
    id: 94, name: "AlphaGenome 2", org: "Google DeepMind", type: "science", icon: "🧬", accent: "#06d6a0",
    status: "current", access: "api", year: 2026,
    desc: "DeepMind's November 2026 DNA model. Predicts how genetic variants affect specific cell types across 68 tissues, trained on more than 100 million single-cell profiles.",
    useTags: ["Genomics", "Variant Effects", "Single Cell", "Disease", "Research API"],
    useCases: [
      "Geneticists prioritize variants that change gene expression in a cell type",
      "Rare-disease teams inspect effects missed by tissue-average models",
      "Labs impute missing measurements from one assay",
      "Researchers query non-commercial access through the AlphaGenome API",
      "Drug teams study cell-state specific regulatory changes"
    ],
    specs: { "Release": "11 Nov 2026", "Tissues": "68", "Access": "API", "Training": "100M+ cell profiles" }
  }),
  entry({
    id: 95, name: "WeatherNext 3", org: "Google DeepMind", type: "science", icon: "🌦️", accent: "#4285f4",
    status: "current", access: "api", year: 2026,
    desc: "Google's September 2026 weather model. Uses live satellite data for hourly forecasts, with surface fields down to 5 km and stronger precipitation skill.",
    useTags: ["Weather", "Hourly Forecasts", "Precipitation", "Satellites", "Climate"],
    useCases: [
      "Forecasts refresh every hour from live geostationary satellites",
      "Maps and Search show more local temperature and moisture",
      "Energy operators plan around cleaner short-range forecasts",
      "Disaster teams watch precipitation with higher skill",
      "Cloud users pull WeatherNext fields through Google APIs"
    ],
    specs: { "Release": "3 Sep 2026", "Resolution": "5 km surface", "Cadence": "Hourly", "Access": "Google products + API" }
  }),
  entry({
    id: 96, name: "AlphaEvolve", org: "Google DeepMind", type: "science", icon: "🧪", accent: "#06d6a0",
    status: "current", access: "api", year: 2025,
    desc: "Gemini-powered coding agent for algorithm discovery. Generally available on Google Cloud, it proposes, scores, and improves programs against a user-defined metric.",
    useTags: ["Algorithm Discovery", "Optimization", "Science", "Cloud", "Code Search"],
    useCases: [
      "Researchers search for better algorithms than a seed program",
      "Infrastructure teams optimize production code against a score",
      "Chip and systems groups explore design heuristics",
      "Scientists apply evolutionary coding to domain problems",
      "Cloud users run the define, measure, optimize, apply loop"
    ],
    specs: { "Release": "2025", "GA": "Jul 2026", "Access": "Google Cloud API", "Base": "Gemini" }
  }),
  entry({
    id: 97, name: "AlphaEarth Foundations", org: "Google DeepMind", type: "science", icon: "🛰️", accent: "#06d6a0",
    status: "current", access: "api", year: 2025,
    desc: "Geospatial foundation model that turns satellite, radar, elevation, and LiDAR data into analysis-ready embeddings, including custom on-demand maps.",
    useTags: ["Earth Observation", "Embeddings", "Climate", "Agriculture", "Mapping"],
    useCases: [
      "Maps forest carbon without a custom remote-sensing stack",
      "Detects landscape change over custom time windows",
      "Agriculture teams monitor crop cycles more often than yearly maps",
      "Disaster teams evaluate damage after an event",
      "Analysts work from unified 10 m satellite embeddings"
    ],
    specs: { "Release": "2025", "Resolution": "10 m embeddings", "Access": "Earth Engine + Maps API", "Update": "Custom cadence" }
  }),

  // RECOMMENDATION & SEARCH
  entry({
    id: 37, name: "YouTube Recommendations", org: "Google", type: "recommendation", icon: "📺", accent: "#ff0000",
    status: "current", access: "app", year: 2016,
    desc: "Deep neural recommendation system serving a large share of videos watched on YouTube using multi-task learning and user signals.",
    useTags: ["Content Discovery", "Personalization", "Engagement", "Creator Growth", "Ad Targeting"],
    useCases: [
      "Serves hundreds of hours of uploads per minute to viewers",
      "Helps unknown creators reach relevant audiences",
      "Personalizes billions of user homepages",
      "Targets advertising to relevant audiences",
      "Surfaces trending content for news discovery"
    ],
    specs: { "Release": "2016", "Scale": "2B+ users", "Type": "Deep Neural Net", "Updates": "Real-time" }
  }),
  entry({
    id: 38, name: "Spotify Discover Weekly", org: "Spotify", type: "recommendation", icon: "🎧", accent: "#1ed760",
    status: "current", access: "app", year: 2015,
    desc: "Collaborative filtering and NLP system that creates personalized 30-song playlists regenerated every Monday.",
    useTags: ["Music Discovery", "Personalization", "Artist Exposure", "Mood Matching", "Playlist Gen"],
    useCases: [
      "Listeners receive a unique playlist matching their taste",
      "Indie artists reach people who would not find them otherwise",
      "Mood-based recommendations for work, exercise, or rest",
      "Cross-region music discovery",
      "Introduces adjacent genres"
    ],
    specs: { "Release": "2015", "Type": "Collaborative Filtering + NLP", "Update": "Weekly", "Songs": "30 per playlist" }
  }),
  entry({
    id: 39, name: "Google Search (AI Overview)", org: "Google", type: "search", icon: "🔍", accent: "#4285f4",
    status: "current", access: "app", year: 2024,
    desc: "AI-powered search synthesis generating direct answers with citations, reducing the need to visit individual web pages.",
    useTags: ["Information Retrieval", "Synthesis", "Research", "Shopping", "Local Search"],
    useCases: [
      "Answers complex multi-part research questions",
      "Synthesizes information from multiple sources",
      "Compares products across reviews",
      "Provides localized business information",
      "Generates step-by-step how-to answers"
    ],
    specs: { "Release": "2024", "Type": "RAG + LLM", "Access": "Google Search", "Speed": "Milliseconds" }
  }),
  entry({
    id: 40, name: "Perplexity AI", org: "Perplexity AI", type: "search", icon: "🌀", accent: "#1464ff",
    status: "current", access: "app", year: 2022,
    desc: "AI-native answer engine combining real-time web search with LLM synthesis for cited, conversational answers.",
    useTags: ["Research", "Fact-checking", "Academic", "News", "Technical Answers"],
    useCases: [
      "Journalists fact-check claims with source citations",
      "Academics survey literature on any topic",
      "Developers get cited technical answers",
      "Breaking news synthesis from many sources",
      "Investment research on company news and markets"
    ],
    specs: { "Release": "2022", "Type": "Search + LLM RAG", "Access": "Free + Pro", "Sources": "Real-time web" }
  }),
];

const categoryStyles = {
  llm: { bg: "#0d1a2a", accent: "#7c6fff", label: "Large Language Models", icon: "🧠" },
  vision: { bg: "#0d1a1a", accent: "#00f5c4", label: "Computer Vision", icon: "👁️" },
  speech: { bg: "#1a0d1a", accent: "#8b5cf6", label: "Speech", icon: "🎙️" },
  music: { bg: "#1a0d14", accent: "#ff6b6b", label: "Music", icon: "🎵" },
  "image-gen": { bg: "#1a1a0d", accent: "#ffd166", label: "Image Generation", icon: "🎨" },
  "video-gen": { bg: "#1a0d0d", accent: "#ff6b6b", label: "Video Generation", icon: "🎬" },
  code: { bg: "#0d1a0d", accent: "#10a37f", label: "Code AI", icon: "💻" },
  multimodal: { bg: "#0d0d1a", accent: "#4285f4", label: "Multimodal", icon: "🌐" },
  agents: { bg: "#1a120d", accent: "#ffa500", label: "AI Agents", icon: "🤖" },
  "world-models": { bg: "#0d141a", accent: "#5b8def", label: "World Models", icon: "🌍" },
  "on-device": { bg: "#10141a", accent: "#00f5c4", label: "Small / On-Device", icon: "📱" },
  embeddings: { bg: "#14100d", accent: "#ffd166", label: "Embeddings and Reranking", icon: "🧬" },
  robotics: { bg: "#1a1a0d", accent: "#ffa500", label: "Robotics", icon: "🦾" },
  driving: { bg: "#0d1520", accent: "#00aaff", label: "Autonomous Driving", icon: "🚗" },
  science: { bg: "#0d1a14", accent: "#06d6a0", label: "Science AI", icon: "🔬" },
  recommendation: { bg: "#1a0d14", accent: "#ff0044", label: "Recommendations", icon: "⭐" },
  search: { bg: "#0d0d1a", accent: "#4285f4", label: "AI Search", icon: "🔍" },
};

const CATEGORY_ORDER = Object.keys(categoryStyles);

let activeFilter = 'all';
let activeStatus = 'all';
let activeAccess = 'all';
let activeYear = 'all';
let activeCompany = 'all';
let searchQuery = '';

function syncFilterOffset() {
  const filter = document.querySelector('.filter-section');
  const sticky = getComputedStyle(filter).position === 'sticky';
  const offset = sticky ? filter.offsetHeight + 12 : 16;
  document.documentElement.style.setProperty('--filter-offset', `${offset}px`);
}

function populateMetaFilters() {
  const yearSelect = document.getElementById('year-filter');
  const companySelect = document.getElementById('company-filter');
  const years = [...new Set(models.map(m => m.year))].sort((a, b) => b - a);
  const companies = [...new Set(models.map(m => m.org))].sort((a, b) => a.localeCompare(b));

  years.forEach(year => {
    const option = document.createElement('option');
    option.value = String(year);
    option.textContent = String(year);
    yearSelect.appendChild(option);
  });

  companies.forEach(company => {
    const option = document.createElement('option');
    option.value = company;
    option.textContent = company;
    companySelect.appendChild(option);
  });
}

function renderCards() {
  const container = document.getElementById('cards-container');
  const noResults = document.getElementById('no-results');
  container.innerHTML = '';

  const filtered = models.filter(m => {
    const matchFilter = activeFilter === 'all' || m.type === activeFilter;
    const matchStatus = activeStatus === 'all' || m.status === activeStatus;
    const matchAccess = activeAccess === 'all' || m.access === activeAccess;
    const matchYear = activeYear === 'all' || String(m.year) === activeYear;
    const matchCompany = activeCompany === 'all' || m.org === activeCompany;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      m.name.toLowerCase().includes(q) ||
      m.org.toLowerCase().includes(q) ||
      m.type.toLowerCase().includes(q) ||
      m.status.toLowerCase().includes(q) ||
      m.access.toLowerCase().includes(q) ||
      String(m.year).includes(q) ||
      m.useTags.some(t => t.toLowerCase().includes(q));
    return matchFilter && matchStatus && matchAccess && matchYear && matchCompany && matchSearch;
  });

  if (filtered.length === 0) {
    noResults.classList.add('show');
    return;
  }
  noResults.classList.remove('show');

  const statusRank = { current: 0, legacy: 1 };
  const groups = {};
  filtered.forEach(m => {
    if (!groups[m.type]) groups[m.type] = [];
    groups[m.type].push(m);
  });
  Object.values(groups).forEach(items => {
    items.sort((a, b) => (statusRank[a.status] - statusRank[b.status]) || (b.year - a.year) || a.name.localeCompare(b.name));
  });

  CATEGORY_ORDER.forEach(type => {
    const items = groups[type];
    if (!items) return;
    const cat = categoryStyles[type] || { label: type, icon: '🤖', accent: '#00f5c4' };

    const header = document.createElement('div');
    header.className = 'category-header reveal';
    header.innerHTML = `
      <div class="cat-icon" style="background: ${cat.accent}1a; border: 1px solid ${cat.accent}33">${cat.icon}</div>
      <div class="cat-title" style="color: ${cat.accent}">${cat.label}</div>
      <div class="cat-line"></div>
      <div class="cat-count">${items.length} model${items.length > 1 ? 's' : ''}</div>
    `;
    container.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'cards-grid';

    items.forEach((m, i) => {
      const card = document.createElement('div');
      card.className = `card reveal status-${m.status}`;
      card.style.cssText = `--card-accent: ${m.accent}; --card-glow: ${m.glow}; animation-delay: ${i * 0.05}s`;

      card.innerHTML = `
        <div class="card-header">
          <div class="card-icon" style="background: ${m.iconBg}; border-color: ${m.iconBorder}">${m.icon}</div>
          <div class="card-meta">
            <div class="card-name">${m.name}</div>
            <div class="card-org">${m.org}</div>
          </div>
          <div class="card-badges">
            <div class="card-type-badge" style="background: ${m.badgeBg}; color: ${m.badgeColor}; border-color: ${m.badgeBorder}">${m.type}</div>
            <div class="card-status-badge ${m.status}">${STATUS_LABELS[m.status]}</div>
          </div>
        </div>
        <div class="card-desc">${m.desc}</div>
        <div class="use-cases">
          <div class="use-cases-title">Applications</div>
          <div class="use-case-tags">
            ${m.useTags.map(t => `<span class="use-tag">${t}</span>`).join('')}
          </div>
        </div>
        <div class="card-footer">
          <div class="detail-chip">
            <div class="chip-dot" style="background: ${m.accent}"></div>
            <span>${m.year}</span>
          </div>
          <div class="detail-chip">
            <div class="chip-dot" style="background: ${m.accent}"></div>
            <span>${ACCESS_LABELS[m.access]}</span>
          </div>
          ${Object.entries(m.specs || {}).slice(0, 2).map(([, v]) => `
            <div class="detail-chip">
              <div class="chip-dot" style="background: ${m.accent}"></div>
              <span>${v}</span>
            </div>
          `).join('')}
        </div>
      `;

      card.addEventListener('click', () => openModal(m));
      grid.appendChild(card);
    });

    container.appendChild(grid);
  });

  setTimeout(observeReveal, 50);
}

function openModal(m) {
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body');
  const specs = {
    ...(m.specs || {}),
    Status: STATUS_LABELS[m.status],
    Access: ACCESS_LABELS[m.access],
    Year: String(m.year),
    Company: m.org,
  };

  body.innerHTML = `
    <div style="display:flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem">
      <div class="modal-header" style="margin-bottom:0">
        <div class="modal-icon" style="background: ${m.iconBg}; border: 1px solid ${m.iconBorder}">${m.icon}</div>
        <div>
          <div class="modal-title">${m.name}</div>
          <div class="modal-org">${m.org} · <span style="color: ${m.badgeColor}">${m.type.toUpperCase()}</span> · ${STATUS_LABELS[m.status]}</div>
        </div>
      </div>
      <button class="modal-close" id="modal-close-btn">✕</button>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">Overview</div>
      <div class="modal-desc">${m.desc}</div>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">Real-World Use Cases</div>
      <ul class="use-case-list">
        ${m.useCases.map(uc => `<li>${uc}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">Technical Specs</div>
      <div class="specs-grid">
        ${Object.entries(specs).map(([k, v]) => `
          <div class="spec-item">
            <div class="spec-key">${k}</div>
            <div class="spec-val">${v}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  overlay.classList.add('open');
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

document.getElementById('modal-overlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});

function bindButtonGroup(containerId, attr, setter) {
  document.getElementById(containerId).addEventListener('click', e => {
    if (e.target.classList.contains('filter-btn')) {
      document.querySelectorAll(`#${containerId} .filter-btn`).forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      setter(e.target.dataset[attr]);
      renderCards();
    }
  });
}

bindButtonGroup('filters', 'filter', value => { activeFilter = value; });
bindButtonGroup('status-filters', 'status', value => { activeStatus = value; });
bindButtonGroup('access-filters', 'access', value => { activeAccess = value; });

document.getElementById('year-filter').addEventListener('change', e => {
  activeYear = e.target.value;
  renderCards();
});

document.getElementById('company-filter').addEventListener('change', e => {
  activeCompany = e.target.value;
  renderCards();
});

document.getElementById('search-input').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderCards();
});

const glow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

function observeReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

document.getElementById('count-models').textContent = models.length;
document.getElementById('count-categories').textContent = CATEGORY_ORDER.length;
document.getElementById('count-orgs').textContent = new Set(models.map(m => m.org)).size;

populateMetaFilters();
syncFilterOffset();
window.addEventListener('resize', syncFilterOffset);
renderCards();
observeReveal();
