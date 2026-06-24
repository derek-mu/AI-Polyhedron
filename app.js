const CDN = "https://img1.aiart.pics/";

const i18n = {
  zh: {
    navPrompts: "提示词库",
    navCollections: "精选专题",
    navTools: "AI 工具集",
    navCreators: "创作者们",
    navAbout: "关于",
    login: "登录",
    heroTitle: "AI 图像生成提示词",
    heroAccent: "灵感库",
    heroDesc: "精选 12,000+ Gemini、ChatGPT、Midjourney、Stable Diffusion 提示词。覆盖文案、设计、绘画全场景，免费复制，激发 AI 创作灵感。",
    followCreators: "一键关注创作者们",
    joinCommunity: "加入交流群 · 共建提示词社区",
    searchPlaceholder: "搜索提示词或作者...",
    all: "全部",
    featured: "精选",
    results: "个结果",
    allMedia: "全部",
    imagesOnly: "仅图片",
    videosOnly: "仅视频",
    newest: "最新发布",
    latestAdded: "最新收录",
    oldest: "最早发布",
    random: "随机排序",
    activeFilters: "当前筛选",
    clearAll: "清除全部",
    noPromptsTitle: "没有找到提示词",
    noPromptsDesc: "试试更换关键词、分类或媒体类型。",
    promptLabel: "提示词",
    copy: "复制",
    share: "分享",
    copyPrompt: "复制提示词",
    copied: "提示词已复制",
    linkCopied: "分享链接已复制",
    signInTitle: "登录 AI Polyhedron",
    signInDesc: "选择一种登录方式，保存你的收藏和提示词灵感。",
    googleSignIn: "使用 Google 登录",
    authTerms: "继续即表示你同意使用 AI Polyhedron 的基础账户服务。",
    googleAuthSoon: "Google 登录入口已准备好，接入 OAuth 后即可启用。",
    collectionsEyebrow: "精选专题库",
    collectionsTitle: "按创作场景整理提示词灵感",
    collectionOne: "商业摄影",
    collectionOneDesc: "产品、香水、食品和广告级构图提示词。",
    collectionTwo: "人物肖像",
    collectionTwoDesc: "棚拍、时尚大片、自然光和叙事肖像。",
    collectionThree: "场景概念",
    collectionThreeDesc: "建筑、室内、城市、幻想世界和视觉开发。",
    footerDesc: "为图像生成整理的 AI 艺术提示词与灵感图库。",
    communityToast: "社区入口已模拟为弹层动作"
  },
  en: {
    navPrompts: "Prompts",
    navCollections: "Collections",
    navTools: "AI Tools",
    navCreators: "Creators",
    navAbout: "About",
    login: "Sign in",
    heroTitle: "AI Art Generation",
    heroAccent: "Prompt Gallery",
    heroDesc: "Curated 12,000+ Gemini, ChatGPT, Midjourney and Stable Diffusion prompts for copy, design and illustration workflows.",
    followCreators: "Follow all creators",
    joinCommunity: "Join the prompt community",
    searchPlaceholder: "Search prompts or authors...",
    all: "All",
    featured: "Featured",
    results: "results",
    allMedia: "All",
    imagesOnly: "Images",
    videosOnly: "Videos",
    newest: "Newest",
    latestAdded: "Recently added",
    oldest: "Oldest",
    random: "Random",
    activeFilters: "Active filters",
    clearAll: "Clear all",
    noPromptsTitle: "No prompts found",
    noPromptsDesc: "Try another keyword, category or media type.",
    promptLabel: "Prompt",
    copy: "Copy",
    share: "Share",
    copyPrompt: "Copy prompt",
    copied: "Prompt copied",
    linkCopied: "Share link copied",
    signInTitle: "Sign in to AI Polyhedron",
    signInDesc: "Choose a sign-in method to save favorites and prompt inspiration.",
    googleSignIn: "Continue with Google",
    authTerms: "By continuing, you agree to use AI Polyhedron's basic account service.",
    googleAuthSoon: "Google sign-in is ready for OAuth integration.",
    collectionsEyebrow: "Collections",
    collectionsTitle: "Prompt inspiration organized by creative workflow",
    collectionOne: "Commercial Photo",
    collectionOneDesc: "Product, perfume, food and advertising-grade image prompts.",
    collectionTwo: "Portraits",
    collectionTwoDesc: "Studio, editorial, natural-light and narrative portrait prompts.",
    collectionThree: "Scene Concepts",
    collectionThreeDesc: "Architecture, interior, city, fantasy world and visual development.",
    footerDesc: "Curated AI art prompts and inspirations for image generation.",
    communityToast: "Community action mocked for this static remake"
  }
};

const categories = [
  ["现实", "Realistic", "images/prompts/20260110/fashionable-woman-next-to-silver-convertible-1.jpg"],
  ["插画", "Illustration", "images/prompts/20251208/nano-banana-sketch-comparison-between-alley-cat-illustration-and-authentic-scene-4.jpg"],
  ["漫画", "Comic", "images/prompts/20251209/nano-banana-pro-rabbits-also-wear-the-same-clothes-1.jpg"],
  ["3D", "3D", "images/prompts/20251213/coca-cola-miniature-building-illustration-2.jpg"],
  ["复古", "Vintage", "images/prompts/20251229/decade-to-decade-portrait-grid-1.jpg"],
  ["图案", "Pattern", "images/prompts/20251212/minimalist-organic-wool-texture-embroidery-pattern-1.jpg"],
  ["抽象", "Abstract", "images/prompts/20260102/minimalist-paint-style-outline-3.jpg"],
  ["人物", "Portrait", "images/prompts/20251213/entertaining-ai-annotation-graffiti-1.jpg"],
  ["头像", "Avatar", "images/prompts/20251222/comparison-of-seedream-4-5-and-nano-banana-pro-styles-2.jpg"],
  ["动物", "Animals", "images/prompts/20251228/first-person-pov-fast-galloping-brown-bear-cover-4.jpg"],
  ["产品", "Product", "images/prompts/20251228/nano-banana-auto-prompt-1.jpg"],
  ["交通工具", "Vehicles", "images/prompts/20251207/nano-banana-pro-3d-stadium-creation-2.jpg"],
  ["风景", "Landscape", "images/prompts/20251208/ethereal-elegance-in-teal-woman-embracing-the-wind-1.jpg"],
  ["城市", "City", "images/prompts/20251227/technical-illustration-generation-1.jpg"],
  ["室内", "Interior", "images/prompts/20260110/beauty-bathroom-series-1.jpg"],
  ["自然", "Nature", "images/prompts/20251216/the-poetic-beauty-of-jia-baoyu-2.jpg"],
  ["建筑", "Architecture", "images/prompts/20251228/character-concept-sheet-2.jpg"],
  ["太空", "Space", "images/prompts/20260110/city-sleeps-beneath-clouds-sphere-calls-boat-sails-4.jpg"],
  ["科幻", "Sci-Fi", "images/prompts/20251201/tiny-cartoon-character-on-paper.jpeg"],
  ["科技", "Technology", "images/prompts/20260110/automated-cooking-manga-pipeline-using-claude-nano-banana-pro-1.jpg"],
  ["神话", "Myth", "images/prompts/20251213/tang-dynasty-poetry-illustration-workflow-4.jpg"],
  ["国风", "Chinese Style", "images/prompts/20251219/ethereal-hanfu-spirit-3.jpg"],
  ["历史", "History", "images/prompts/20251220/love-stories-from-the-long-river-of-history-2.png"],
  ["奇幻", "Fantasy", "images/prompts/20251201/japanese-ukiyo-e-style-demon-slayer-themed-card-design-4.jpg"],
  ["赛博朋克", "Cyberpunk", "images/prompts/20251201/create-a-movie-storyboard.jpeg"],
  ["可爱", "Cute", "images/prompts/20251230/precise-face-modeling-prompt-metadata-2.jpg"],
  ["时尚", "Fashion", "images/prompts/20251213/style-mixed-breakfast-cafe-1.jpg"],
  ["美食", "Food", "images/prompts/20251201/3d-snack-cartoon-world.jpeg"],
  ["游戏", "Game", "images/prompts/20251201/tiny-cartoon-character-on-paper.jpeg"],
  ["影视", "Film", "images/prompts/20251223/gemini-nano-banana-pro-young-woman-paragliding-1.jpg"],
  ["工艺", "Craft", "images/prompts/20260106/threadcrafted-portraits-2.jpg"],
  ["节庆", "Festival", "images/prompts/20260103/happy-new-year-1.jpg"]
].map(([zh, en, cover]) => ({ zh, en, cover: CDN + cover }));

const fallbackPrompts = [
  {
    id: "life-imitating-art",
    title: { zh: "艺术灵感生活化", en: "Life Imitating Art" },
    author: "Shreya♡",
    model: "nanoBanana-Pro",
    mediaType: "image",
    featured: true,
    date: 1772341769000,
    image: CDN + "images/prompts/20260301/life-imitating-art-img-1.jpg",
    tags: ["柔和灯光", "Vintage Books", "Artistic Mood", "Timeless Elegance", "Artist's Studio", "Classical Profile", "Cream Palette"],
    prompt: "Life imitating art.\n\nChannel classical studio energy into a modern editorial portrait. Use soft window light, vintage books, cream tones, graceful profile pose and quiet painterly atmosphere."
  },
  {
    id: "editorial-fashion",
    title: { zh: "超现实主义时尚肖像", en: "Ultra-realistic Editorial Fashion Portrait" },
    author: "Professor",
    model: "nanoBanana-Pro",
    mediaType: "image",
    featured: true,
    date: 1772339485000,
    image: CDN + "images/prompts/20260301/ultra-realistic-editorial-fashion-portrait-img-1.jpg",
    tags: ["Minimalist Background", "Dramatic Lighting", "Fashion Portrait", "Monochrome Cinematic", "Luxury Editorial"],
    prompt: "Create an ultra-realistic fashion editorial portrait with a minimalist studio backdrop, strong chiaroscuro lighting, crisp skin detail, restrained monochrome styling and magazine cover polish."
  },
  {
    id: "cinematic-fashion",
    title: { zh: "Gemini Nano Banana 2 - 时尚编辑摄影", en: "Cinematic Fashion Editorial Photo" },
    author: "Zara",
    model: "nanoBanana-Pro",
    mediaType: "image",
    featured: false,
    date: 1772338620000,
    image: CDN + "images/prompts/20260301/gemini-nano-banana-2-cinematic-fashion-editorial-photo-img-1.jpg",
    tags: ["Portrait", "Studio Backdrop", "Leather Jacket", "Cool Desaturated", "Key Light"],
    prompt: "Generate a cinematic fashion portrait on a seamless studio backdrop. Leather jacket, cool desaturated palette, sharp key light, confident stance, premium editorial finish."
  },
  {
    id: "locker-room",
    title: { zh: "C罗更衣室肖像", en: "Football Locker Room Portrait" },
    author: "Harboriis",
    model: "nanoBanana-Pro",
    mediaType: "image",
    featured: false,
    date: 1772335716000,
    image: CDN + "images/prompts/20260301/cristiano-ronaldo-locker-room-portrait-img-1.jpg",
    tags: ["Portrait", "Professional Photography", "Athletic", "Spotlight", "Wooden Locker Room"],
    prompt: "A professional locker room sports portrait with warm wood lockers, dramatic overhead spotlight, national-team colors, athletic confidence and realistic commercial photography detail."
  },
  {
    id: "rose-garden",
    title: { zh: "青春少女玫瑰园写真", en: "Young Woman in Rose Garden Portrait" },
    author: "underwood",
    model: "nanoBanana-Pro",
    mediaType: "image",
    featured: false,
    date: 1772334521000,
    image: CDN + "images/prompts/20260301/young-woman-rose-garden-portrait-img-1.jpg",
    tags: ["Natural Light", "Outdoor Portrait", "Rose Garden", "Gentle Smile", "Natural Beauty"],
    prompt: "Outdoor portrait in a lush rose garden. Gentle smile, natural light, soft background blur, denim styling, warm skin tones, relaxed documentary photography."
  },
  {
    id: "pergola-blueprint",
    title: { zh: "手绘蓝图变为真实木质凉亭", en: "Photoreal Structure from Simple Pergola Blueprint" },
    author: "M",
    model: "nanoBanana-Pro",
    mediaType: "video",
    featured: true,
    date: 1772332651000,
    image: CDN + "images/prompts/20260301/photoreal-structure-from-simple-pergola-blueprint-img-1.jpg",
    tags: ["Photorealistic", "Technical Drawing", "Garden Scene", "Wooden Pergola", "Architecture"],
    prompt: "Transform a simple hand-drawn pergola blueprint into a photoreal garden structure. Preserve design logic, add natural wood grain, afternoon light and realistic landscaping."
  },
  {
    id: "urban-weekend",
    title: { zh: "周末时光的亚洲女性", en: "Weekend Moments with an Asian Woman" },
    author: "Adam也叫吉米",
    model: "nanoBanana-Pro",
    mediaType: "video",
    featured: false,
    date: 1772332334000,
    image: CDN + "images/prompts/20260301/weekend-moments-with-an-asian-woman-video-1-cover.jpg",
    tags: ["Realistic Photography", "Urban Background", "POV Shot", "Weekend Mood", "Soft Smiling"],
    prompt: "A warm weekend POV street portrait with realistic urban background, soft smile, natural clothing details, shallow depth of field and relaxed cinematic atmosphere."
  },
  {
    id: "drink-product",
    title: { zh: "Nano Banana Pro 商业饮品摄影", en: "Nano Banana Pro Commercial Drink Photography" },
    author: "Meem",
    model: "nanoBanana-Pro",
    mediaType: "image",
    featured: true,
    date: 1772330885000,
    image: CDN + "images/prompts/20260301/nano-banana-pro-on-gemini-and-gpt-image-1-5-img-1.jpg",
    tags: ["高清分辨率", "奢华商业摄影", "奶油溅射", "巧克力装饰", "工作室灯光"],
    prompt: "Luxury drink product photography with high-speed cream splash, chocolate garnish, reflective gold label, controlled studio lighting and high-resolution commercial retouching."
  },
  {
    id: "action-warehouse",
    title: { zh: "谷歌 Gemini Nano Banana 2", en: "Google Gemini Nano Banana 2" },
    author: "auqib",
    model: "nanoBanana-Pro",
    mediaType: "image",
    featured: false,
    date: 1772329740000,
    image: CDN + "images/prompts/20260301/google-gemini-nano-banana-2-img-1.jpg",
    tags: ["Motion Blur", "Film Grain", "Dynamic Action", "Industrial Warehouse", "Warm Highlights"],
    prompt: "Hollywood action still in an industrial warehouse. Low camera angle, motion blur, warm highlights, film grain, intense energy and high contrast cinematic lighting."
  },
  {
    id: "orange-portrait",
    title: { zh: "焦橙色圆领衫与黑色墨镜男士", en: "Stylish Man in Burnt Orange Crewneck and Black Sunglasses" },
    author: "K",
    model: "nanoBanana-Pro",
    mediaType: "image",
    featured: false,
    date: 1772326999000,
    image: CDN + "images/prompts/20260301/stylish-man-in-burnt-orange-crewneck-and-black-sunglasses-img-1.jpg",
    tags: ["Shallow Depth of Field", "Cinematic Lighting", "Black Sunglasses", "Burnt Orange", "Deep Gradient Backdrop"],
    prompt: "Stylish male portrait in a burnt orange crewneck and black sunglasses. Deep gradient backdrop, calm aura, cinematic rim light and full-frame fashion composition."
  },
  {
    id: "perfume-dream",
    title: { zh: "奢华香水场景的梦幻产品摄影", en: "Dreamy Product Photography in a Luxury Perfume Scene" },
    author: "Synthia",
    model: "nanoBanana-Pro",
    mediaType: "video",
    featured: true,
    date: 1772326987000,
    image: CDN + "images/prompts/20260301/dreamy-product-photography-luxury-perfume-scene-img-1.jpg",
    tags: ["Glass Bottle", "Luxury Perfume", "Volumetric Lighting", "Dreamy Photography", "Natural Paradise"],
    prompt: "Luxury perfume bottle in a dreamy natural paradise. Glass reflections, shallow depth of field, ethereal volumetric lighting, premium minimalist label and high-end product styling."
  },
  {
    id: "elixir-royale",
    title: { zh: "ÉLIXIR ROYALE Noir Opulence - 高速奢华香水商业摄影", en: "ÉLIXIR ROYALE Noir Opulence" },
    author: "Lena",
    model: "GPT Image 1.5",
    mediaType: "image",
    featured: false,
    date: 1772324200000,
    image: CDN + "images/prompts/20260301/elixir-royale-noir-opulence-high-speed-luxury-perfume-commercial-photography-img-1.jpg",
    tags: ["Product", "Perfume", "Luxury", "Commercial Photography", "High Speed"],
    prompt: "Noir luxury perfume campaign with black glass, amber highlights, high-speed liquid motion, glossy surface reflections and dramatic commercial lighting."
  }
];

const state = {
  lang: localStorage.getItem("aiart-lang") || "zh",
  theme: localStorage.getItem("aiart-theme") || "light",
  query: "",
  category: null,
  filter: "all",
  media: "all",
  sort: "newest",
  view: "masonry",
  prompts: fallbackPrompts,
  selected: null
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function localTitle(item) {
  return item.title[state.lang] || item.title.zh || item.title.en;
}

function normalizePrompt(item) {
  const media = item.mediaType || (item.videos?.length ? "video" : "image");
  const imagePath = item.images?.[0]?.path || item.videos?.[0]?.cover || "";
  return {
    id: item.id,
    title: item.title || { zh: item.title, en: item.title },
    author: item.author?.name || item.author || "AI Polyhedron Creator",
    model: item.model || "AI Model",
    mediaType: media,
    featured: Boolean(item.isFeatured),
    date: item.publishedAt || item.createdAt || Date.now(),
    image: imagePath.startsWith("http") ? imagePath : CDN + imagePath,
    tags: item.tags || [],
    prompt: item.prompt || buildPromptFromTags(item)
  };
}

function buildPromptFromTags(item) {
  const title = item.title?.en || item.title?.zh || "AI art prompt";
  const tags = (item.tags || []).slice(0, 7).join(", ");
  return `${title}\n\nCreate a polished AI image using these visual directions: ${tags}. Keep composition intentional, lighting cinematic and details production-ready.`;
}

async function hydrateFromApi() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const response = await fetch("https://aiart.pics/api/prompts?limit=24&offset=0&sort=newest", { mode: "cors", signal: controller.signal });
    if (!response.ok) return;
    const data = await response.json();
    if (Array.isArray(data.prompts) && data.prompts.length) {
      const apiPrompts = data.prompts.map(normalizePrompt);
      const map = new Map([...apiPrompts, ...fallbackPrompts].map((item) => [item.id, item]));
      state.prompts = Array.from(map.values());
      render();
    }
  } catch {
    render();
  } finally {
    clearTimeout(timeout);
  }
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("aiart-lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  $("#langLabel").textContent = lang === "zh" ? "中" : "EN";
  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (i18n[lang][key]) el.placeholder = i18n[lang][key];
  });
  renderCategories();
  render();
}

function setTheme(theme) {
  state.theme = theme;
  localStorage.setItem("aiart-theme", theme);
  document.documentElement.classList.toggle("dark", theme === "dark");
  $("#themeIcon").textContent = theme === "dark" ? "◐" : "▱";
}

function renderCategories() {
  $("#categoryGrid").innerHTML = categories.map((category) => {
    const label = state.lang === "zh" ? category.zh : category.en;
    const active = state.category === category.zh ? " active" : "";
    return `<button class="category-card${active}" type="button" data-category="${category.zh}">
      <img src="${category.cover}" alt="${label}" loading="lazy" />
      <span>${label}</span>
    </button>`;
  }).join("");
}

function filteredPrompts() {
  const query = state.query.trim().toLowerCase();
  let items = state.prompts.filter((item) => {
    const haystack = [
      item.title.zh,
      item.title.en,
      item.author,
      item.model,
      item.mediaType,
      ...item.tags
    ].join(" ").toLowerCase();
    const queryOk = !query || haystack.includes(query);
    const categoryOk = !state.category || item.tags.join(" ").toLowerCase().includes(state.category.toLowerCase()) || localTitle(item).toLowerCase().includes(state.category.toLowerCase());
    const filterOk = state.filter !== "featured" || item.featured;
    const mediaOk = state.media === "all" || item.mediaType === state.media;
    return queryOk && categoryOk && filterOk && mediaOk;
  });

  if (state.sort === "oldest") items = items.sort((a, b) => a.date - b.date);
  if (state.sort === "newest" || state.sort === "added") items = items.sort((a, b) => b.date - a.date);
  if (state.sort === "random") items = items.sort((a, b) => a.id.localeCompare(b.id)).sort(() => 0.5 - Math.random());
  return items;
}

function renderFilters() {
  const chips = [];
  if (state.category) chips.push({ type: "category", label: state.lang === "zh" ? state.category : (categories.find((c) => c.zh === state.category)?.en || state.category) });
  if (state.query) chips.push({ type: "query", label: state.query });
  if (state.filter === "featured") chips.push({ type: "filter", label: i18n[state.lang].featured });
  if (state.media !== "all") chips.push({ type: "media", label: state.media === "image" ? i18n[state.lang].imagesOnly : i18n[state.lang].videosOnly });
  $("#activeFilters").classList.toggle("hidden", chips.length === 0);
  $("#filterChips").innerHTML = chips.map((chip) => `<button class="chip" type="button" data-chip="${chip.type}">#${chip.label} ×</button>`).join("");
}

function renderCards(items) {
  const gallery = $("#gallery");
  gallery.className = `gallery ${state.view}`;
  gallery.innerHTML = items.map((item, index) => {
    const ratio = state.view === "grid" ? "1 / 1" : index % 5 === 0 ? "4 / 5" : index % 5 === 2 ? "3 / 4" : "1 / 1";
    const title = localTitle(item);
    const media = item.mediaType === "video" ? "▶ Video" : "";
    return `<button class="card" type="button" data-id="${item.id}" style="aspect-ratio:${ratio}">
      ${media ? `<span class="media-pill">${media}</span>` : ""}
      <img src="${item.image}" alt="${title}" loading="lazy" />
      <span class="card-overlay">
        <h3>${title}</h3>
        <span class="card-meta"><span>@${item.author}</span><span>${item.model}</span></span>
      </span>
    </button>`;
  }).join("");
}

function render() {
  const items = filteredPrompts();
  $("#resultCount").textContent = items.length || (state.prompts.length ? 0 : 11571);
  renderFilters();
  renderCards(items);
  $("#emptyState").classList.toggle("hidden", items.length !== 0);
  $$(".tab").forEach((button) => button.classList.toggle("active", button.dataset.filter === state.filter));
  $("#masonryBtn").classList.toggle("active", state.view === "masonry");
  $("#gridBtn").classList.toggle("active", state.view === "grid");
  renderCategories();
}

function openModal(id) {
  const item = state.prompts.find((prompt) => prompt.id === id);
  if (!item) return;
  state.selected = item;
  $("#modalImage").src = item.image;
  $("#modalImage").alt = localTitle(item);
  $("#modalModel").textContent = item.model.toUpperCase();
  $("#modalTitle").textContent = localTitle(item);
  $("#modalAuthor").textContent = `@${item.author}`;
  $("#modalAuthorBadge").innerHTML = `<span class="avatar-dot">${item.author.slice(0, 2).toUpperCase()}</span><span>@${item.author}</span>`;
  $("#modalTags").innerHTML = item.tags.map((tag) => `<button class="tag" type="button" data-tag="${tag}">#${tag}</button>`).join("");
  $("#modalPrompt").textContent = item.prompt;
  $("#promptModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", `#prompt=${encodeURIComponent(item.id)}`);
}

function closeModal() {
  $("#promptModal").classList.add("hidden");
  document.body.style.overflow = "";
  state.selected = null;
  if (location.hash.startsWith("#prompt=")) history.replaceState(null, "", location.pathname);
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  showToast(message);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function openAuthModal() {
  $("#authModal")?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeAuthModal() {
  $("#authModal")?.classList.add("hidden");
  if ($("#promptModal")?.classList.contains("hidden")) document.body.style.overflow = "";
}

function bindEvents() {
  $("#langToggle").addEventListener("click", () => setLanguage(state.lang === "zh" ? "en" : "zh"));
  $("#themeToggle").addEventListener("click", () => setTheme(state.theme === "dark" ? "light" : "dark"));
  $("#loginButton")?.addEventListener("click", openAuthModal);
  $("#authClose")?.addEventListener("click", closeAuthModal);
  $("#authBackdrop")?.addEventListener("click", closeAuthModal);
  $("#googleLogin")?.addEventListener("click", () => showToast(i18n[state.lang].googleAuthSoon));
  $("#searchInput").addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
  });
  $("#categoryGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = state.category === button.dataset.category ? null : button.dataset.category;
    document.getElementById("browse").scrollIntoView({ behavior: "smooth", block: "start" });
    render();
  });
  $(".tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.filter = button.dataset.filter;
    render();
  });
  $("#mediaSelect").addEventListener("change", (event) => {
    state.media = event.target.value;
    render();
  });
  $("#sortSelect").addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });
  $("#masonryBtn").addEventListener("click", () => {
    state.view = "masonry";
    render();
  });
  $("#gridBtn").addEventListener("click", () => {
    state.view = "grid";
    render();
  });
  $("#gallery").addEventListener("click", (event) => {
    const card = event.target.closest("[data-id]");
    if (card) openModal(card.dataset.id);
  });
  $("#filterChips").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-chip]");
    if (!chip) return;
    if (chip.dataset.chip === "category") state.category = null;
    if (chip.dataset.chip === "query") {
      state.query = "";
      $("#searchInput").value = "";
    }
    if (chip.dataset.chip === "filter") state.filter = "all";
    if (chip.dataset.chip === "media") {
      state.media = "all";
      $("#mediaSelect").value = "all";
    }
    render();
  });
  $("#clearFilters").addEventListener("click", () => {
    state.category = null;
    state.query = "";
    state.filter = "all";
    state.media = "all";
    $("#searchInput").value = "";
    $("#mediaSelect").value = "all";
    render();
  });
  $("#closeModal").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("#authModal")?.classList.contains("hidden")) closeAuthModal();
    if (event.key === "Escape" && !$("#promptModal").classList.contains("hidden")) closeModal();
  });
  $("#copyPrompt").addEventListener("click", () => state.selected && copyText(state.selected.prompt, i18n[state.lang].copied));
  $("#smallCopy").addEventListener("click", () => state.selected && copyText(state.selected.prompt, i18n[state.lang].copied));
  $("#shareButton").addEventListener("click", () => copyText(location.href, i18n[state.lang].linkCopied));
  $("#modalTags").addEventListener("click", (event) => {
    const tag = event.target.closest("[data-tag]");
    if (!tag) return;
    state.query = tag.dataset.tag;
    $("#searchInput").value = state.query;
    closeModal();
    render();
    document.getElementById("browse").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#modalAuthor").addEventListener("click", () => {
    if (!state.selected) return;
    state.query = state.selected.author;
    $("#searchInput").value = state.query;
    closeModal();
    render();
  });
  $("#communityButton").addEventListener("click", () => showToast(i18n[state.lang].communityToast));
  $("#backTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => $("#backTop").classList.toggle("visible", scrollY > 460));
}

bindEvents();
setLanguage(state.lang);
setTheme(localStorage.getItem("aiart-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
hydrateFromApi();

const hashId = decodeURIComponent(location.hash.replace("#prompt=", ""));
if (hashId) setTimeout(() => openModal(hashId), 300);
