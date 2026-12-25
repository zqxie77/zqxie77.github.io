export const SELF_NAME = "Zequn Xie";

export const profile = {
  name: "Zequn Xie",
  nativeName: "谢泽群",
  bio: "Master's student at Zhejiang University, working on agentic reinforcement learning.",
  affiliation: "Zhejiang University",
  location: "Hangzhou, China",
  email: "zqxie@zju.edu.cn",
  avatar: "/avatar.jpg",
  siteUrl: "https://zqxie77.github.io",
  github: "https://github.com/zqxie77",
  scholar: "https://scholar.google.com/citations?user=Oa1MpPkAAAAJ&hl=en",
  xiaohongshu:
    "https://www.xiaohongshu.com/user/profile/66f2520d000000001d033b78?xsec_token=ABK0-Y5MNUXVa2_3WoFqRZWAz7nlSicJz8N5bW4VD-MRw=&xsec_source=pc_followed",
  researchSummary:
    "Agentic Reinforcement Learning in complex interactive environments, with applications in tool-use, deep research, and code agents.",
  /** Venues named in the About Me paragraph. */
  highlightVenues: ["ACL", "EMNLP", "AAAI", "TOIS"],
  lastUpdated: "2026-12-14",
  visitorCounter: {
    href: "https://www.easycounter.com/",
    src: "https://www.easycounter.com/counter.php?zexie",
  },
};

export const advisors = [
  { title: "Dr.", name: "Tao Jin", href: "https://hugddygff.github.io/" },
  {
    title: "Prof.",
    name: "Zhou Zhao",
    href: "https://mypage.zju.edu.cn/zhaozhou",
  },
];

export type NewsItem = { date: string; text: string };

/** Newest first. `text` supports **bold** markers. */
export const news: NewsItem[] = [
  {
    date: "2026.12.25",
    text: "🎉 The **3DGameAgentBench** paper ranked **1st** on Hugging Face Daily Papers.",
  },
  {
    date: "2026.12.14",
    text: "🎉 The **LingSante-3.1-flash** technical report ranked **1st** on Hugging Face Daily Papers.",
  },
  {
    date: "2026.10",
    text: "Serving as an **Area Chair** for ACL Rolling Review (ARR), October 2026.",
  },
  { date: "2026.08", text: "🎉🎉 Two papers were accepted at **EMNLP 2026**." },
  {
    date: "2026.06",
    text: "🎉 One paper is accepted by **ACM Transactions on Information Systems (TOIS)**.",
  },
  { date: "2026.04", text: "🎉🎉 Five papers are accepted by **ACL 2026**!" },
  {
    date: "2026.03",
    text: "🎉 One paper is accepted by **ICME 2026** as a **Spotlight**.",
  },
  { date: "2026.01", text: "🎉 Three papers are accepted by **ICASSP 2026**." },
  { date: "2025.11", text: "🎉 One paper is accepted by **AAAI 2026**." },
  { date: "2025.08", text: "🎉 One paper is accepted by **EMNLP 2025** (Main)." },
];

export type EducationItem = {
  start: string;
  end: string;
  degree: string;
  department: string;
  school: string;
  schoolUrl: string;
};

export const education: EducationItem[] = [
  {
    start: "2024.09",
    end: "2027.07",
    degree: "Master's student",
    department: "College of Computer Science",
    school: "Zhejiang University",
    schoolUrl: "https://www.zju.edu.cn/",
  },
];

export const honorsAndAwards = [
  {
    date: "2026-10",
    title: "National Scholarship (Top 1%)",
    institution: "Zhejiang University",
  },
  {
    date: "2025-10",
    title: "National Scholarship (Top 1%)",
    institution: "Zhejiang University",
  },
];

export type LinkKind =
  | "paper"
  | "code"
  | "huggingFace"
  | "leaderboard"
  | "website"
  | "contributors"
  | "productHunt";

export type Publication = {
  title: string;
  /** Append "†" to a name to mark co-first authorship. */
  authors: string[];
  role?: string;
  venue?: string;
  year: number;
  /** Shown inside the venue badge, e.g. "Main". */
  track?: string;
  /** Shown in red after the badge, e.g. "Spotlight". */
  highlight?: string;
  type: "conference" | "journal" | "preprint" | "release";
  /** Where the title links to; defaults to `links.paper`. */
  url?: string;
  links: Partial<Record<LinkKind, string>>;
  linkLabels?: Partial<Record<LinkKind, string>>;
  /** Enables a GitHub star count on the code link, with this value as a fallback. */
  githubStars?: number;
  /** Adds an expandable "BibTeX" entry with a copy button. */
  bibtex?: string;
};

export type BenchmarkImage = {
  src: string;
  alt: string;
  previewAspectRatio?: number;
};

type Project = Publication & { figure?: BenchmarkImage };

export const projects: Project[] = [
  {
    title: "Frontier Life Science Bench 1.0",
    authors: [
      "Scaling",
      "Jincheng Wang",
      "Haodong Li",
      "Xiao Cui",
      "Yaxuan Hu",
      "Zequn Xie",
      "Ziqi Liu",
    ],
    year: 2026,
    type: "release",
    links: {
      paper: "https://github.com/scalingx666-ai/frontier-life-science-1.0/blob/main/docs/paper.pdf",
      code: "https://github.com/scalingx666-ai/frontier-life-science-1.0",
    },
    linkLabels: { code: "GitHub" },
  },
  {
    title: "3DGameAgentBench: Benchmarking Coding Agents on Iterative Multi-Turn 3D Game Development",
    authors: ["Zequn Xie"],
    role: "Core Team",
    year: 2026,
    type: "release",
    url: "https://3dgameagentbench.github.io/",
    links: {
      paper: "https://arxiv.org/abs/2612.41291",
      code: "https://github.com/suyoumo/3DGameAgentBench",
      huggingFace: "https://huggingface.co/papers/2612.41291",
      leaderboard: "https://3dgameagentbench.github.io/#leaderboard",
      website: "https://3dgameagentbench.github.io/team.html",
    },
    linkLabels: { code: "GitHub", huggingFace: "HF Papers (1st on Dec 25)", website: "Team" },
    figure: {
      src: "/projects/3dgameagentbench-overview.png",
      alt: "3DGameAgentBench overview showing the genres of its 65 games and the agent leaderboard",
      previewAspectRatio: 1152 / 523,
    },
  },
  {
    title: "Humanity's Endless Exam: A Co-Evolving Benchmark for Proposing and Solving Open Problems",
    authors: ["HEE Contributors"],
    year: 2026,
    type: "release",
    githubStars: Number(process.env.HEE_STARS || "62"),
    url: "https://halley-lab.github.io/hee/",
    links: {
      code: "https://github.com/Halley-Lab/hee",
      website: "https://halley-lab.github.io/hee/",
      contributors: "https://halley-lab.github.io/hee/contributors.html",
    },
    linkLabels: { code: "GitHub", website: "Project Page" },
  },
];

export type ModelRelease = Publication & {
  url: string;
  summary: string;
  benchmark: BenchmarkImage;
};

const lingSanteReportUrl = "https://arxiv.org/abs/2612.16318";

export const modelReleases: ModelRelease[] = [
  {
    title: "Hy4.1 flash",
    authors: ["Tencent Hy Team"],
    summary:
      "An open-weight multimodal MoE with 220B total parameters, 12B active per token, and up to 1M tokens of context. It supports knowledge work, frontend development, and computer use.",
    benchmark: {
      src: "/model-releases/hy4.1-flash.png",
      alt: "Hy4.1 flash WorkIndex 2.0 scores versus cost per task for comparison models",
    },
    year: 2026,
    type: "release",
    url: "https://huggingface.co/tencent/Hy4.1-flash",
    links: {
      code: "https://github.com/Tencent-Hunyuan/Hy4.1-flash",
      website: "https://huggingface.co/tencent/Hy4.1-flash",
    },
    linkLabels: { code: "GitHub", website: "Hugging Face" },
    bibtex: `@misc{tencent2026hy41flash,
  title        = {Hy4.1 flash},
  author       = {{Tencent Hy Team}},
  year         = {2026},
  howpublished = {\\url{https://huggingface.co/tencent/Hy4.1-flash}},
  note         = {Model release}
}`,
  },
  {
    title: "Hy4 flash",
    authors: ["Tencent Hy Team"],
    summary:
      "A 220B multimodal MoE with about 12B active parameters and a 1M-token context, built for everyday productivity tasks.",
    benchmark: {
      src: "/model-releases/hy4-flash.webp",
      alt: "WorkIndex performance and task cost for Hy4 flash and comparison models",
    },
    year: 2026,
    type: "release",
    url: "https://huggingface.co/tencent/Hy4-flash",
    links: {
      code: "https://github.com/Tencent-Hunyuan/Hy4-flash",
      website: "https://huggingface.co/tencent/Hy4-flash",
    },
    linkLabels: { code: "GitHub", website: "Hugging Face" },
    bibtex: `@misc{tencent2026hy4flash,
  title        = {Hy4 flash},
  author       = {{Tencent Hy Team}},
  year         = {2026},
  howpublished = {\\url{https://huggingface.co/tencent/Hy4-flash}},
  note         = {Model release}
}`,
  },
  {
    title: "Hy4",
    authors: ["Tencent Hy Team"],
    summary:
      "Tencent's flagship open-weight multimodal model for software engineering, agent workflows, and document tasks. Its 770B-parameter language backbone activates 49B parameters per token and supports a 1M-token context.",
    benchmark: {
      src: "/model-releases/hy4.webp",
      alt: "Hy4 benchmark highlights compared with Hy4 preview and other models",
    },
    year: 2026,
    type: "release",
    url: "https://huggingface.co/tencent/Hy4",
    links: {
      code: "https://github.com/Tencent-Hunyuan/Hy4",
      website: "https://huggingface.co/tencent/Hy4",
    },
    linkLabels: { code: "GitHub", website: "Hugging Face" },
    bibtex: `@misc{tencent2026hy4,
  title        = {Hy4},
  author       = {{Tencent Hy Team}},
  year         = {2026},
  howpublished = {\\url{https://huggingface.co/tencent/Hy4}},
  note         = {Model release}
}`,
  },
  {
    title: "Hy4 preview",
    authors: ["Tencent Hy Team"],
    summary:
      "A 770B MoE preview with 49B active parameters, covering software engineering, game development, and scientific research.",
    benchmark: {
      src: "/model-releases/hy4-preview.webp",
      alt: "Hy4 preview benchmark highlights across productivity and research tasks",
    },
    year: 2026,
    type: "release",
    url: "https://huggingface.co/tencent/Hy4-preview",
    links: {
      code: "https://github.com/Tencent-Hunyuan/Hy4-preview",
      website: "https://huggingface.co/tencent/Hy4-preview",
    },
    linkLabels: { code: "GitHub", website: "Hugging Face" },
    bibtex: `@misc{tencent2026hy4preview,
  title        = {Hy4 preview},
  author       = {{Tencent Hy Team}},
  year         = {2026},
  howpublished = {\\url{https://huggingface.co/tencent/Hy4-preview}},
  note         = {Model release}
}`,
  },
  {
    title: "LingSante-3.1-flash",
    authors: ["inclusionAI"],
    summary:
      "A 560B MoE with 25B active parameters and a 1M-token context for medical reasoning and long-horizon healthcare workflows.",
    benchmark: {
      src: "/model-releases/lingsante-3.1-flash.webp",
      alt: "LingSante-3.1-flash benchmark overview",
    },
    year: 2026,
    type: "release",
    url: "https://huggingface.co/inclusionAI/LingSante-3.1-flash",
    links: {
      paper: lingSanteReportUrl,
      website: "https://huggingface.co/inclusionAI/LingSante-3.1-flash",
    },
    linkLabels: { paper: "Technical Report", website: "Hugging Face" },
  },
  {
    title: "Ling-3.0-flash-Sante",
    authors: ["inclusionAI"],
    summary:
      "A 124B model with 5.1B active parameters and a 256K-token context for medical reasoning and tool-assisted healthcare research.",
    benchmark: {
      src: "/model-releases/ling-3.0-flash-sante.webp",
      alt: "Ling-3.0-flash-Sante benchmark overview across healthcare, reasoning, and agent tasks",
      previewAspectRatio: 1345 / 520,
    },
    year: 2026,
    type: "release",
    url: "https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante",
    links: {
      website: "https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante",
    },
    linkLabels: { website: "Hugging Face" },
  },
];

/** Generally newest first by paper acceptance, preprint posting, or public release date. */
export const publications: Publication[] = [
  {
    title: "LingSante-3.1-flash: Pushing the Frontier of Medical Intelligence",
    authors: ["LingSante Team"],
    role: "Zequn Xie, contributor",
    venue: "Technical Report",
    year: 2026,
    type: "preprint",
    links: {
      paper: lingSanteReportUrl,
      website: "https://huggingface.co/papers/2612.16318",
    },
    linkLabels: { website: "Hugging Face Daily Papers (1st on Dec 14)" },
  },
  {
    title: "From Delegation to Coordination: Learning Efficient Multi-Agent Deep Research",
    authors: [
      "Yuyang Wu†",
      "Yang Liu†",
      "Zequn Xie†",
      "Junjie Wang",
      "Dan Yang",
      "Zhehao Tan",
      "Ding-Chu Zhang",
      "Junming Yang",
      "Yue Shen",
      "Jian Wang",
      "Jinjie Gu",
    ],
    venue: "arXiv",
    year: 2026,
    type: "preprint",
    links: {
      paper: "https://arxiv.org/abs/2611.17041",
    },
  },
  {
    title:
      "SlimSearcher: Training Efficiency-Aware Web Agents via Adaptive Reward Gating",
    authors: [
      "Zequn Xie†",
      "Junjie Wang†",
      "Dan Yang",
      "Jie Feng",
      "Yue Shen",
      "Jian Wang",
      "Jinjie Gu",
    ],
    venue: "EMNLP",
    year: 2026,
    type: "conference",
    links: {
      paper: "https://aclanthology.org/2026.findings-emnlp.517/",
      code: "https://github.com/AQ-MedAI/AntAFu-DeepResearch",
    },
  },
  {
    title:
      "PeopleSearchBench: Evaluating AI-Powered People Search Platforms with Criteria-Grounded Verification",
    authors: [
      "Tianyu Shi",
      "Wei Wang",
      "Zequn Xie",
      "Shuai Zhang",
      "Boyang Xia",
      "Chenyu Zeng",
      "Qi Zhang",
      "Lynn Ai",
      "Yaqi Yu",
      "Kaiming Zhang",
      "Feiyue Tang",
      "Zhenyu Yu",
      "Lei Ding",
    ],
    venue: "EMNLP",
    year: 2026,
    track: "Industry",
    type: "conference",
    githubStars: Number(process.env.PEOPLE_SEARCH_BENCH_STARS ?? "159"),
    links: {
      paper: "https://aclanthology.org/2026.emnlp-industry.66/",
      code: "https://github.com/LessieAI/people-search-bench",
      website: "https://lessie.ai/",
      productHunt: "https://www.producthunt.com/products/lessie-ai-2/awards",
    },
    linkLabels: {
      code: "GitHub",
      website: "Lessie AI",
      productHunt: "Product Hunt (2nd on launch day)",
    },
  },
  {
    title:
      "Dynamic Uncertainty Learning with Noisy Correspondence for Text-based Person Retrieval",
    authors: [
      "Zequn Xie",
      "Chuxin Wang",
      "Sihang Cai",
      "Fangming Feng",
      "Guijin Luo",
      "Qifei Zhang",
      "Jingyuan Chen",
      "Tao Jin",
    ],
    venue: "TOIS",
    year: 2026,
    type: "journal",
    links: {
      paper: "https://dl.acm.org/doi/10.1145/3831683",
      code: "https://github.com/zqxie77/DUNC",
    },
  },
  {
    title: "WebClipper: Efficient Evolution of Web Agents with Graph-based Trajectory Pruning",
    authors: [
      "Junjie Wang",
      "Zequn Xie",
      "Dan Yang",
      "Jie Feng",
      "Yue Shen",
      "Duolin Sun",
      "Meixiu Long",
      "Yihan Jiao",
      "Zhehao Tan",
      "Jian Wang",
      "Peng Wei",
      "Jinjie Gu",
    ],
    venue: "ACL",
    year: 2026,
    track: "Main",
    type: "conference",
    links: {
      paper: "https://aclanthology.org/2026.acl-long.988/",
      code: "https://github.com/AQ-MedAI/AntAFu-DeepResearch/tree/main/WebClipper",
    },
  },
  {
    title:
      "DPDV: Dual-Pathway and Dual-View Representation Learning for Bridging Information Asymmetry in Text-Video Retrieval",
    authors: ["Zequn Xie", "Xin Liu", "Fangming Feng", "Boyun Zhang", "Tao Jin"],
    venue: "ACL",
    year: 2026,
    track: "Main",
    highlight: "Selected for Oral Presentation",
    type: "conference",
    links: {
      paper: "https://aclanthology.org/2026.acl-long.244/",
    },
  },
  {
    title:
      "Bridging the Pose-Semantic Gap: A Cascade Framework for Text-Based Person Anomaly Search",
    authors: [
      "Zequn Xie",
      "Guijin Luo",
      "Chuxin Wang",
      "Sihang Cai",
      "Tao Jin",
      "Zhou Zhao",
    ],
    venue: "ACL",
    year: 2026,
    type: "conference",
    links: {
      code: "https://github.com/GridNexus/SSDC",
      productHunt: "https://github.com/GridNexus",
    },
  },
  {
    title:
      "Iterative Self-Correction for Text-Driven Person Re-Identification with Large Vision-Language Models",
    authors: [
      "Guijin Luo†",
      "Zequn Xie†",
      "Sihang Cai",
      "Chuxin Wang",
      "Zhou Zhao",
    ],
    venue: "ACL",
    year: 2026,
    type: "conference",
    links: {
      code: "https://github.com/GridNexus/Auto-ReID",
      productHunt: "https://github.com/GridNexus",
    },
  },
  {
    title:
      "Generative-to-Discriminative Test-Time Adaptation via Manifold-Aware Diffusion and Bayesian Distillation",
    authors: [
      "Boyun Zhang†",
      "Zequn Xie†",
      "Fangming Feng",
      "Zihan Zhang",
      "Yongbo He",
      "Chuxin Wang",
      "Sihang Cai",
      "Tao Jin",
    ],
    venue: "ACL",
    year: 2026,
    type: "conference",
    links: {},
  },
  {
    title:
      "Rectifying the Emotional Flow: Aligning Priors and Dynamic Guidance for High-Arousal Text-to-Speech",
    authors: [
      "Fangming Feng",
      "Dongjie Fu",
      "Zequn Xie",
      "Yu Zhang",
      "Yangyang Wu",
      "Zhou Zhao",
      "Tao Jin",
    ],
    venue: "ACL",
    year: 2026,
    track: "Main",
    type: "conference",
    links: {},
  },
  {
    title:
      "Text-Guided Optimal Transport for Aerial-Ground Person Re-Identification",
    authors: ["Guijin Luo†", "Zequn Xie†", "Sihang Cai", "Ke Lei"],
    venue: "ICME",
    year: 2026,
    highlight: "Spotlight",
    type: "conference",
    links: {},
  },
  {
    title:
      "CONQUER: Context-Aware Representation with Query Enhancement for Text-Based Person Search",
    authors: ["Zequn Xie"],
    venue: "ICASSP",
    year: 2026,
    type: "conference",
    links: {
      paper: "https://arxiv.org/abs/2601.18625",
      code: "https://github.com/zqxie77/CONQUER",
    },
  },
  {
    title:
      "HVD: Human Vision-Driven Video Representation Learning for Text-Video Retrieval",
    authors: [
      "Zequn Xie",
      "Xin Liu",
      "Boyun Zhang",
      "Yuxiao Lin",
      "Sihang Cai",
      "Tao Jin",
    ],
    venue: "ICASSP",
    year: 2026,
    type: "conference",
    links: {
      paper: "https://arxiv.org/abs/2601.16155",
      code: "https://github.com/OPA067/HVD",
    },
  },
  {
    title:
      "Delving Deeper: Hierarchical Visual Perception for Robust Video-Text Retrieval",
    authors: ["Zequn Xie", "Boyun Zhang", "Yuxin Lin", "Tao Jin"],
    venue: "ICASSP",
    year: 2026,
    type: "conference",
    links: {
      paper: "https://arxiv.org/abs/2601.12768",
    },
  },
  {
    title:
      "Scene-Aware Spatiotemporal Generalization: Towards Robust Temporal Action Detection Across Domains",
    authors: ["Fangming Feng", "Zequn Xie", "Yangyang Wu", "Tao Jin"],
    venue: "AAAI",
    year: 2026,
    type: "conference",
    links: {},
  },
  {
    title: "Chat-Driven Text Generation and Interaction for Person Retrieval",
    authors: [
      "Zequn Xie",
      "Chuxin Wang",
      "Sihang Cai",
      "Shulei Wang",
      "Tao Jin",
    ],
    venue: "EMNLP",
    year: 2025,
    track: "Main",
    type: "conference",
    links: {
      paper: "https://aclanthology.org/2025.emnlp-main.266/",
    },
  },
];

export type ServiceItem = { role: string; venues: string[] };

export const service: ServiceItem[] = [
  { role: "Area Chair", venues: ["ACL Rolling Review (ARR), October 2026"] },
  { role: "Program Committee Member", venues: ["AAAI 2026", "AAAI 2027"] },
  {
    role: "Journal Reviewer",
    venues: [
      "ACM Computing Surveys (CSUR)",
      "IEEE Transactions on Image Processing (TIP)",
    ],
  },
  {
    role: "Conference Reviewer",
    venues: [
      "ICLR 2027",
      "The ACM Web Conference 2027 (Long Papers)",
      "ICASSP 2026",
      "ACM MM 2026",
      "ACL Rolling Review (ARR), August 2026",
    ],
  },
];

export function authorName(author: string) {
  return author.replace(/†$/, "");
}

export function isCoFirst(author: string) {
  return author.endsWith("†");
}
