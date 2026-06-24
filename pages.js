const pageI18n = {
  zh: {
    navPrompts: "提示词库",
    navCollections: "精选专题",
    navTools: "AI 工具集",
    navCreators: "创作者们",
    navAbout: "关于",
    login: "登录",
    footerDesc: "为图像生成整理的 AI 艺术提示词与灵感图库。",
    signInTitle: "登录 AI Polyhedron",
    signInDesc: "选择一种登录方式，保存你的收藏和提示词灵感。",
    googleSignIn: "使用 Google 登录",
    authTerms: "继续即表示你同意使用 AI Polyhedron 的基础账户服务。",
    googleAuthSoon: "Google 登录入口已准备好，接入 OAuth 后即可启用。",
    toolsTitle: "AI 工具集",
    toolsDesc: "精选最好用的 AI 绘画、写作、开发工具、模型站和辅助资源，助你的创作一臂之力。",
    toolsSearch: "搜索工具...",
    noToolsTitle: "没有找到工具",
    noToolsDesc: "试试换一个关键词或分类。",
    popular: "热门",
    visual: "Visual Generation",
    chat: "Chat & Assistant",
    development: "Development",
    productivity: "Writing & Productivity",
    workflow: "Models & Workflow",
    all: "全部",
    aboutTitleLead: "探索 AI 艺术的",
    aboutTitleAccent: "无限可能",
    aboutDesc: "AI Polyhedron 是一个致力于分享高质量 AI 绘画提示词的社区平台。无论你是初学者还是经验丰富的艺术家，在这里都能找到属于你的灵感缪斯。",
    featureGallery: "精选图库",
    featureGalleryDesc: "收录各种风格、主题的高质量提示词，激发你的创作灵感。",
    featureCopy: "一键复制",
    featureCopyDesc: "轻松复制提示词，无缝对接 Gemini、Midjourney、Stable Diffusion 等工具。",
    featureLang: "多语言支持",
    featureLangDesc: "支持中英文界面，连接全球 AI 艺术爱好者。",
    featureCreators: "创作者展示",
    featureCreatorsDesc: "展示优秀创作者及其作品，鼓励社区分享与交流。",
    openSourceTitle: "开源仓库",
    openSourceDesc: "12,000+ 提示词开源在 GitHub，支持下载、学习和贡献。",
    followTitle: "关注作者",
    followCreators: "一键关注创作者们",
    followDesc: "关注创作者们获取更多 AI 艺术灵感和项目更新。"
  },
  en: {
    navPrompts: "Prompts",
    navCollections: "Collections",
    navTools: "AI Tools",
    navCreators: "Creators",
    navAbout: "About",
    login: "Sign in",
    footerDesc: "Curated AI art prompts and inspirations for image generation.",
    signInTitle: "Sign in to AI Polyhedron",
    signInDesc: "Choose a sign-in method to save favorites and prompt inspiration.",
    googleSignIn: "Continue with Google",
    authTerms: "By continuing, you agree to use AI Polyhedron's basic account service.",
    googleAuthSoon: "Google sign-in is ready for OAuth integration.",
    toolsTitle: "AI Tools",
    toolsDesc: "A curated directory of AI image, writing, development, model and workflow resources for faster creative work.",
    toolsSearch: "Search tools...",
    noToolsTitle: "No tools found",
    noToolsDesc: "Try another keyword or category.",
    popular: "Popular",
    visual: "Visual Generation",
    chat: "Chat & Assistant",
    development: "Development",
    productivity: "Writing & Productivity",
    workflow: "Models & Workflow",
    all: "All",
    aboutTitleLead: "Explore AI Art",
    aboutTitleAccent: "Without Limits",
    aboutDesc: "AI Polyhedron is a community platform for sharing high-quality AI image prompts. Whether you are a beginner or an experienced artist, you can find a useful spark here.",
    featureGallery: "Curated Gallery",
    featureGalleryDesc: "High-quality prompts across styles and themes to spark your next image.",
    featureCopy: "One-click Copy",
    featureCopyDesc: "Copy prompts into Gemini, Midjourney, Stable Diffusion and other tools.",
    featureLang: "Bilingual UI",
    featureLangDesc: "Chinese and English support for a broader AI art community.",
    featureCreators: "Creator Showcase",
    featureCreatorsDesc: "Highlighting excellent creators and encouraging community exchange.",
    openSourceTitle: "Open Repository",
    openSourceDesc: "12,000+ prompts are open on GitHub for download, learning and contribution.",
    followTitle: "Follow the Author",
    followCreators: "Follow all creators",
    followDesc: "Follow the creators for more AI art inspiration and project updates."
  }
};

const toolTags = [
  ["all", "全部", "All"],
  ["Alibaba", "Alibaba (6)", "Alibaba (6)"],
  ["ByteDance", "ByteDance (5)", "ByteDance (5)"],
  ["Google", "Google (4)", "Google (4)"],
  ["OpenAI", "OpenAI (2)", "OpenAI (2)"],
  ["Midjourney", "Midjourney (2)", "Midjourney (2)"],
  ["SD", "SD (7)", "SD (7)"],
  ["Gemini", "Gemini (3)", "Gemini (3)"],
  ["GPT", "GPT (2)", "GPT (2)"],
  ["China", "China (19)", "China (19)"],
  ["Coding", "Coding (10)", "Coding (10)"],
  ["Design", "Design (8)", "Design (8)"],
  ["Open Source", "Open Source (7)", "Open Source (7)"],
  ["Models", "Models (6)", "Models (6)"],
  ["Workflow", "Workflow (5)", "Workflow (5)"],
  ["Search", "Search (4)", "Search (4)"],
  ["Desktop", "Desktop (4)", "Desktop (4)"],
  ["Video", "Video (2)", "Video (2)"],
  ["3D", "3D (2)", "3D (2)"]
];

const toolSections = [
  {
    key: "popular",
    tools: [
      ["OpenAI", "ChatGPT 的创造者，引领 AI 革命。", "Creator of ChatGPT and a key AI platform.", "https://openai.com", ["OpenAI", "GPT", "LLM"]],
      ["Google Gemini", "Google 最强大的多模态 AI 模型。", "Google's powerful multimodal AI model.", "https://gemini.google.com", ["Google", "Gemini", "Multimodal"]],
      ["Midjourney", "目前最强大的 AI 绘画工具，运行在 Discord 上。", "A leading AI image generation tool on Discord.", "https://midjourney.com", ["Midjourney", "High Quality", "Discord"]],
      ["Grok", "X 推出的 AI 搜索与对话工具。", "AI search and chat from X.", "https://grok.com", ["LLM", "Search"]],
      ["Claude", "Anthropic 推出的强大 AI 助手，擅长长文本理解。", "A capable assistant from Anthropic, strong at long-context work.", "https://claude.ai", ["Claude", "LLM"]],
      ["ComfyUI", "最强大的基于节点的 Stable Diffusion 界面。", "Node-based Stable Diffusion workflow interface.", "https://comfy.org", ["Workflow", "Open Source", "Local"]],
      ["即梦", "抖音旗下免费 AI 图片创作工具。", "Free AI image creation tool from ByteDance.", "https://jimeng.jianying.com", ["ByteDance", "China", "Design"]],
      ["Kling AI", "快手推出的 AI 图像和视频创作平台。", "Image and video generation platform from Kuaishou.", "https://klingai.com", ["Kuaishou", "Video", "High Quality"]],
      ["Lovart", "专注于艺术创作的 AI 生成平台。", "AI generation platform focused on art creation.", "https://lovart.ai", ["Design", "China"]],
      ["Civitai", "最大的 Stable Diffusion 模型分享社区。", "Large Stable Diffusion model sharing community.", "https://civitai.com", ["SD", "Models", "Community"]]
    ]
  },
  {
    key: "visual",
    tools: [
      ["Stable Diffusion", "开源 AI 绘画模型的代表，可本地部署。", "Open image generation model family for local workflows.", "https://stability.ai", ["Stability AI", "SD", "Open Source"]],
      ["Leonardo.ai", "功能全面的 AI 绘图平台，支持模型训练。", "Full-featured image platform with model training.", "https://leonardo.ai", ["SD", "Cloud", "Models"]],
      ["Flux.1", "AI 绘画新标杆，超强开源文生图模型。", "High-quality open text-to-image model family.", "https://blackforestlabs.ai", ["FLUX", "Open Source", "High Quality"]],
      ["Adobe Firefly", "Adobe 旗下的创意生成模型，数字创意行业新宠。", "Adobe's creative generative model suite.", "https://firefly.adobe.com", ["Adobe", "Design"]],
      ["SeaArt", "强大的 AI 绘画生成与模型分享平台。", "Image generation and model-sharing platform.", "https://seaart.ai", ["SD", "Models", "Community"]],
      ["Canva AI", "Canva 的免费 AI 绘画工具。", "Canva's approachable AI design and image tools.", "https://canva.cn", ["Design"]],
      ["Bing Image Creator", "基于 DALL-E 的 AI 绘画工具，免费且高质量。", "DALL-E powered image creation from Microsoft.", "https://cn.bing.com/images/create", ["Microsoft", "Dall-e"]],
      ["Tripo AI", "快速生成高质量 3D 模型。", "Generate 3D models quickly from text or image.", "https://tripo3d.ai", ["3D", "Design"]]
    ]
  },
  {
    key: "chat",
    tools: [
      ["Perplexity", "结合搜索引擎的 AI 对话助手，提供实时信息。", "Answer engine combining search and AI chat.", "https://perplexity.ai", ["Search", "LLM"]],
      ["Poe", "快速访问 GPT-4、Claude 等多种 AI 模型。", "One interface for many AI models.", "https://poe.com", ["Aggregator", "GPT", "Claude"]],
      ["DeepSeek", "深度求索推出的开源 MoE 大模型。", "Open model and assistant from DeepSeek.", "https://deepseek.com", ["DeepSeek", "Coding", "Open Source"]],
      ["Kimi", "Moonshot AI 推出的智能助手，擅长长文本处理。", "Assistant known for long document understanding.", "https://kimi.com", ["China", "LLM"]],
      ["豆包", "字节跳动推出的 AI 对话助手。", "AI assistant from ByteDance.", "https://doubao.com", ["ByteDance", "China"]]
    ]
  },
  {
    key: "development",
    tools: [
      ["Google AI Studio", "Google 官方生成式 AI 开发平台。", "Google's developer platform for Gemini and Imagen.", "https://aistudio.google.com", ["Google", "Gemini", "Coding"]],
      ["Cursor", "基于 VS Code 的 AI 原生代码编辑器。", "AI-native code editor based on VS Code.", "https://cursor.com", ["IDE", "Desktop", "Coding"]],
      ["Windsurf", "Codeium 推出的 AI 代码编辑器。", "Agentic coding editor from Codeium.", "https://windsurf.com", ["IDE", "Desktop", "Coding"]],
      ["Trae", "字节跳动推出的 AI 集成开发环境。", "AI integrated development environment from ByteDance.", "https://trae.ai", ["ByteDance", "IDE", "Coding"]],
      ["Lovable", "AI 驱动的全栈应用开发平台。", "AI full-stack app generation platform.", "https://lovable.dev", ["Coding", "Productivity"]],
      ["v0", "Vercel 推出的 AI 代码生成工具，快速生成 UI 组件。", "Vercel's AI UI generation tool.", "https://v0.dev", ["Coding", "Design"]]
    ]
  },
  {
    key: "workflow",
    tools: [
      ["Hugging Face", "AI 领域的 GitHub，托管各类模型和数据集。", "Model and dataset hub for the AI community.", "https://huggingface.co", ["Models", "Open Source"]],
      ["OpenRouter", "统一的 LLM API 聚合平台，价格优惠。", "Unified API gateway for many language models.", "https://openrouter.ai", ["API", "Aggregator"]],
      ["Dify", "开源的 LLM 应用开发平台。", "Open-source LLM application development platform.", "https://dify.ai", ["Agent", "Workflow", "Open Source"]],
      ["n8n", "公平代码的工作流自动化工具。", "Workflow automation for connecting apps and AI.", "https://n8n.io", ["Workflow", "Open Source"]],
      ["ModelScope", "阿里推出的“魔搭”模型社区。", "Model community from Alibaba.", "https://modelscope.cn", ["Alibaba", "Models", "China"]]
    ]
  }
].map((section) => ({
  key: section.key,
  tools: section.tools.map(([name, zh, en, url, tags]) => ({ name, zh, en, url, tags }))
}));

const pageState = {
  lang: localStorage.getItem("aiart-lang") || "zh",
  theme: localStorage.getItem("aiart-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  query: "",
  tag: "all"
};

function q(selector) {
  return document.querySelector(selector);
}

function qa(selector) {
  return Array.from(document.querySelectorAll(selector));
}

function applyPageLanguage(lang) {
  pageState.lang = lang;
  localStorage.setItem("aiart-lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  const label = q("#langLabel");
  if (label) label.textContent = lang === "zh" ? "中" : "EN";
  qa("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (pageI18n[lang][key]) el.textContent = pageI18n[lang][key];
  });
  qa("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (pageI18n[lang][key]) el.placeholder = pageI18n[lang][key];
  });
  if (document.body.dataset.page === "tools") renderTools();
}

function applyPageTheme(theme) {
  pageState.theme = theme;
  localStorage.setItem("aiart-theme", theme);
  document.documentElement.classList.toggle("dark", theme === "dark");
  const icon = q("#themeIcon");
  if (icon) icon.textContent = theme === "dark" ? "◐" : "▱";
}

function renderToolFilters() {
  const wrap = q("#toolFilters");
  if (!wrap) return;
  wrap.innerHTML = toolTags.map(([value, zh, en]) => {
    const label = pageState.lang === "zh" ? zh : en;
    return `<button class="tool-filter ${pageState.tag === value ? "active" : ""}" type="button" data-tool-tag="${value}">${label}</button>`;
  }).join("");
}

function toolMatches(tool) {
  const query = pageState.query.trim().toLowerCase();
  const text = [tool.name, tool.zh, tool.en, ...tool.tags].join(" ").toLowerCase();
  const queryOk = !query || text.includes(query);
  const tagOk = pageState.tag === "all" || tool.tags.includes(pageState.tag);
  return queryOk && tagOk;
}

function renderTools() {
  renderToolFilters();
  const sections = toolSections.map((section) => ({
    ...section,
    tools: section.tools.filter(toolMatches)
  })).filter((section) => section.tools.length);
  const root = q("#toolSections");
  if (!root) return;
  root.innerHTML = sections.map((section) => {
    const title = pageI18n[pageState.lang][section.key];
    return `<section class="tool-section">
      <h2>${title} <span>${section.tools.length}</span></h2>
      <div class="tool-grid">
        ${section.tools.map((tool) => `<a class="tool-card" href="${tool.url}" target="_blank" rel="noreferrer">
          <span class="tool-logo">${tool.name.slice(0, 2).toUpperCase()}</span>
          <strong>${tool.name}</strong>
          <p>${pageState.lang === "zh" ? tool.zh : tool.en}</p>
          <span class="tool-card-tags">${tool.tags.map((tag) => `<em>${tag}</em>`).join("")}</span>
        </a>`).join("")}
      </div>
    </section>`;
  }).join("");
  const empty = q("#toolEmpty");
  if (empty) empty.classList.toggle("hidden", sections.length !== 0);
}

function showPageToast(message) {
  const toast = q("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showPageToast.timer);
  showPageToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function openPageAuthModal() {
  q("#authModal")?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closePageAuthModal() {
  q("#authModal")?.classList.add("hidden");
  document.body.style.overflow = "";
}

function bindPageEvents() {
  q("#langToggle")?.addEventListener("click", () => applyPageLanguage(pageState.lang === "zh" ? "en" : "zh"));
  q("#themeToggle")?.addEventListener("click", () => applyPageTheme(pageState.theme === "dark" ? "light" : "dark"));
  q("#loginButton")?.addEventListener("click", openPageAuthModal);
  q("#authClose")?.addEventListener("click", closePageAuthModal);
  q("#authBackdrop")?.addEventListener("click", closePageAuthModal);
  q("#googleLogin")?.addEventListener("click", () => showPageToast(pageI18n[pageState.lang].googleAuthSoon));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !q("#authModal")?.classList.contains("hidden")) closePageAuthModal();
  });
  q("#toolSearch")?.addEventListener("input", (event) => {
    pageState.query = event.target.value;
    renderTools();
  });
  q("#toolFilters")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tool-tag]");
    if (!button) return;
    pageState.tag = button.dataset.toolTag;
    renderTools();
  });
  q("#backTop")?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => q("#backTop")?.classList.toggle("visible", scrollY > 460));
}

bindPageEvents();
applyPageTheme(pageState.theme);
applyPageLanguage(pageState.lang);
