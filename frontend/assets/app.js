const API_BASE = window.location.hostname.endsWith("github.io")
  ? "https://agrowise-ai-api.onrender.com"
  : window.location.origin;

const translations = {
  bn: {
    skip: "মূল কনটেন্টে যান",
    brandTag: "স্মার্ট কৃষির সহায়ক",
    navHome: "হোম",
    navRecommend: "ফসলের পরামর্শ",
    navCrops: "ফসলসমূহ",
    navInsights: "মডেল তথ্য",
    mainNavigation: "প্রধান নেভিগেশন",
    mobileNavigation: "মোবাইল নেভিগেশন",
    languageLabel: "ভাষা",
    menuOpen: "মেনু খুলুন",
    menuClose: "মেনু বন্ধ করুন",
    searchAria: "ফসল খুঁজুন",
    heroEyebrow: "তথ্য-নির্ভর কৃষি · ২২টি ফসল",
    heroTitle: "আপনার জমির জন্য<br><em>সঠিক ফসল</em> বেছে নিন",
    heroDescription: "মাটির পুষ্টি ও আবহাওয়ার তথ্য দিন। AgroWise AI তার প্রশিক্ষিত মডেল ব্যবহার করে সম্ভাব্য ফসলের পরামর্শ দেবে।",
    heroCta: "পরামর্শ নিন",
    heroLink: "মডেল সম্পর্কে জানুন",
    heroProof: "প্রশিক্ষিত Random Forest মডেল · ৭টি মাটি ও আবহাওয়ার বৈশিষ্ট্য",
    heroPhotoTitle: "তথ্য দিয়ে শুরু,",
    heroPhotoCaption: "স্থানীয় কৃষি-জ্ঞান দিয়ে যাচাই",
    heroImageAlt: "সবুজ ধানক্ষেতে পাকা ধান",
    cropsCount: "ফসলের ধরন",
    accuracyLabel: "পরীক্ষার নির্ভুলতা",
    datasetFact: "ডেটাসেটের নমুনা",
    featuresFact: "ইনপুট বৈশিষ্ট্য",
    classesFact: "ফসলের শ্রেণি",
    checkingStatus: "API যাচাই হচ্ছে",
    serviceFact: "লাইভ মডেল সংযোগ",
    recommendEyebrow: "আপনার জমির তথ্য",
    recommendTitle: "ফসলের পরামর্শ নিন",
    recommendIntro: "সাতটি মান দিন—মডেলটি তার প্রশিক্ষিত ফসলগুলোর মধ্যে মিল খুঁজবে।",
    modelBadge: "Random Forest · ২২ শ্রেণি",
    formTitle: "মাটি ও আবহাওয়া",
    formSubtitle: "পরীক্ষাগারের বা এলাকার পরিমাপ ব্যবহার করুন",
    exampleLabel: "উদাহরণ দিয়ে শুরু",
    exampleChoose: "একটি নমুনা বেছে নিন",
    exampleRice: "ধানের উপযোগী নমুনা",
    exampleApple: "আপেলের উপযোগী নমুনা",
    exampleCoffee: "কফির উপযোগী নমুনা",
    nitrogen: "নাইট্রোজেন",
    phosphorus: "ফসফরাস",
    potassium: "পটাশিয়াম",
    temperature: "তাপমাত্রা",
    humidity: "আর্দ্রতা",
    soilPh: "মাটির pH",
    rainfall: "বৃষ্টিপাত",
    formNote: "পুষ্টি ও বৃষ্টিপাত ঋণাত্মক হতে পারে না; তাপমাত্রা -৩০–৬০°C, আর্দ্রতা ০–১০০% এবং pH ০–১৪ সীমার বাইরে হলে গ্রহণ করা হয় না।",
    submitButton: "ফসলের পরামর্শ দেখুন",
    calculating: "হিসাব হচ্ছে...",
    resultKicker: "আপনার ফলাফল",
    resultEmptyTitle: "আপনার ফলাফল এখানে",
    resultEmptyText: "মাটির তথ্য পূরণ করে পরামর্শ বাটনে চাপ দিন।",
    resultEmptyFoot: "প্রশিক্ষিত মডেলের পূর্বাভাস",
    resultSuccess: "সম্ভাব্য উপযোগী ফসল",
    voteShare: "মডেলের ভোট-শেয়ার",
    confidenceNote: "এটি মডেলের class vote share; ক্যালিব্রেটেড সম্ভাবনা বা ফলনের নিশ্চয়তা নয়।",
    resultDisclaimer: "ফলাফলটি গবেষণামূলক পূর্বাভাস—স্থানীয় কৃষিবিদের পরামর্শ নিন।",
    warningOutside: "এই মানগুলো প্রশিক্ষণ ডেটার সীমার বাইরে: ",
    unavailableMessage: "পূর্বাভাস সেবা এখন সংযোগযোগ্য নয়। পরে আবার চেষ্টা করুন।",
    submitError: "পরামর্শ তৈরি করা যায়নি। ইনপুট যাচাই করে আবার চেষ্টা করুন।",
    fieldRequired: "এই মানটি দিতে হবে।",
    fieldNumber: "একটি বৈধ সংখ্যা লিখুন।",
    fieldRange: "মানটি গ্রহণযোগ্য সীমার বাইরে।",
    cropsEyebrow: "মডেলের পরিসর",
    cropsTitle: "২২টি ফসল, এক জায়গায়",
    cropsIntro: "মডেলের প্রশিক্ষণে থাকা ফসলগুলোর পরিচিতি দেখুন।",
    searchPlaceholder: "ফসল খুঁজুন...",
    filterAll: "সব ফসল <span>22</span>",
    filterFruit: "ফল",
    filterPulse: "ডাল",
    filterCereal: "শস্য",
    filterCash: "অর্থকরী ফসল",
    emptySearch: "এই নামে কোনো ফসল পাওয়া যায়নি।",
    insightsEyebrow: "পরীক্ষা ও স্বচ্ছতা",
    insightsTitle: "মডেল কীভাবে কাজ করে",
    insightsIntro: "নোটবুকে নথিভুক্ত পরীক্ষার ফলাফল—ডেটাসেটের বাইরের বাস্তব ফলের নিশ্চয়তা নয়।",
    notebookLink: "গবেষণা নোটবুক",
    performanceEyebrow: "পরীক্ষার সেট",
    performanceTitle: "মডেল পারফরম্যান্স",
    featureEyebrow: "Random Forest",
    featureTitle: "ফিচারের গুরুত্ব",
    featureIntro: "প্রশিক্ষিত মডেলের feature importance—কারণ-সম্পর্ক নয়।",
    testAccuracy: "Random Forest · পরীক্ষার নির্ভুলতা",
    performanceNote: "Stratified 80/20 split · 1,760 train / 440 test · macro averages",
    cautionTitle: "সতর্কতা",
    cautionText: "এই প্রজেক্টের ডেটাসেট ও পরীক্ষার ফল শিক্ষামূলক। মডেলটি অঞ্চল, মাটির ল্যাব-পরীক্ষা, জাত, বাজার বা মৌসুমের সব বিষয় বিবেচনা করে না। সিদ্ধান্তের আগে স্থানীয় কৃষি বিশেষজ্ঞের সঙ্গে যাচাই করুন।",
    footerText: "শিক্ষামূলক ফসল-সুপারিশ প্রজেক্ট · বাস্তব কৃষি সিদ্ধান্তে বিশেষজ্ঞের পরামর্শ নিন।",
    footerModel: "প্রশিক্ষিত Random Forest · ২২টি শ্রেণি",
    imageCredits: "ছবির স্বত্ব",
    onlineStatus: "মডেল অনলাইন",
    offlineStatus: "মডেল অফলাইন",
    fruit: "ফল",
    pulse: "ডাল",
    cereal: "শস্য",
    cash: "অর্থকরী ফসল",
    rangeLabel: "প্রশিক্ষণের পরিসর",
    metricsAccuracy: "Accuracy",
    metricsF1: "Macro F1",
    metricsCV: "5-fold CV F1",
    importances: {
      rainfall: "বৃষ্টিপাত",
      humidity: "আর্দ্রতা",
      K: "পটাশিয়াম (K)",
      P: "ফসফরাস (P)",
      N: "নাইট্রোজেন (N)",
      temperature: "তাপমাত্রা",
      ph: "মাটির pH",
    },
  },
  en: {
    skip: "Skip to main content",
    brandTag: "A helper for smarter farming",
    navHome: "Home",
    navRecommend: "Recommendation",
    navCrops: "Crops",
    navInsights: "Model insights",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    languageLabel: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    searchAria: "Search crops",
    heroEyebrow: "Data-informed agriculture · 22 crops",
    heroTitle: "Choose the<br><em>right crop</em> for your land",
    heroDescription: "Enter soil nutrients and climate readings. AgroWise AI uses its trained model to recommend a possible crop from its 22 classes.",
    heroCta: "Get a recommendation",
    heroLink: "Explore the model",
    heroProof: "Trained Random Forest · 7 soil and climate features",
    heroPhotoTitle: "Start with data,",
    heroPhotoCaption: "validate with local agronomic knowledge",
    heroImageAlt: "Ripe rice growing in a green paddy field",
    cropsCount: "crop classes",
    accuracyLabel: "test accuracy",
    datasetFact: "dataset samples",
    featuresFact: "input features",
    classesFact: "crop classes",
    checkingStatus: "Checking API",
    serviceFact: "Live model connection",
    recommendEyebrow: "Your field data",
    recommendTitle: "Get a crop recommendation",
    recommendIntro: "Enter all seven values. The model compares them with its trained crop classes.",
    modelBadge: "Random Forest · 22 classes",
    formTitle: "Soil & climate",
    formSubtitle: "Use lab results or local measurements",
    exampleLabel: "Try a sample",
    exampleChoose: "Choose a sample profile",
    exampleRice: "Rice-like sample",
    exampleApple: "Apple-like sample",
    exampleCoffee: "Coffee-like sample",
    nitrogen: "Nitrogen",
    phosphorus: "Phosphorus",
    potassium: "Potassium",
    temperature: "Temperature",
    humidity: "Humidity",
    soilPh: "Soil pH",
    rainfall: "Rainfall",
    formNote: "Nutrients and rainfall cannot be negative; temperature must be -30–60°C, humidity 0–100%, and pH 0–14.",
    submitButton: "Show recommendation",
    calculating: "Calculating...",
    resultKicker: "Your result",
    resultEmptyTitle: "Your result will appear here",
    resultEmptyText: "Enter soil values and request a recommendation.",
    resultEmptyFoot: "Prediction from the trained model",
    resultSuccess: "Potentially suitable crop",
    voteShare: "Model vote share",
    confidenceNote: "This is the forest's class vote share, not a calibrated probability or yield guarantee.",
    resultDisclaimer: "This is a research prediction—please check with a local agricultural expert.",
    warningOutside: "These values are outside the training-data range: ",
    unavailableMessage: "The prediction service is not reachable right now. Please try again later.",
    submitError: "Could not create a recommendation. Check the inputs and try again.",
    fieldRequired: "This value is required.",
    fieldNumber: "Enter a valid number.",
    fieldRange: "This value is outside the accepted range.",
    cropsEyebrow: "Model coverage",
    cropsTitle: "22 crops, one place",
    cropsIntro: "Browse the crops included in model training.",
    searchPlaceholder: "Search crops...",
    filterAll: "All crops <span>22</span>",
    filterFruit: "Fruit",
    filterPulse: "Pulses",
    filterCereal: "Cereals",
    filterCash: "Cash crops",
    emptySearch: "No crops match that search.",
    insightsEyebrow: "Evaluation & transparency",
    insightsTitle: "How the model works",
    insightsIntro: "Evaluation reported in the notebook—not a guarantee of results outside this dataset.",
    notebookLink: "Research notebook",
    performanceEyebrow: "Held-out test set",
    performanceTitle: "Model performance",
    featureEyebrow: "Random Forest",
    featureTitle: "Feature importance",
    featureIntro: "Importance in the trained model—not evidence of causation.",
    testAccuracy: "Random Forest · test accuracy",
    performanceNote: "Stratified 80/20 split · 1,760 train / 440 test · macro averages",
    cautionTitle: "Important",
    cautionText: "This project's dataset and test results are educational. The model does not account for every region, lab soil test, cultivar, market, or season. Check with a local agricultural expert before making decisions.",
    footerText: "Educational crop-recommendation project · Consult a local expert for farming decisions.",
    footerModel: "Trained Random Forest · 22 classes",
    imageCredits: "Image credits",
    onlineStatus: "Model online",
    offlineStatus: "Model offline",
    fruit: "Fruit",
    pulse: "Pulse",
    cereal: "Cereal",
    cash: "Cash crop",
    rangeLabel: "Training range",
    metricsAccuracy: "Accuracy",
    metricsF1: "Macro F1",
    metricsCV: "5-fold CV F1",
    importances: {
      rainfall: "Rainfall",
      humidity: "Humidity",
      K: "Potassium (K)",
      P: "Phosphorus (P)",
      N: "Nitrogen (N)",
      temperature: "Temperature",
      ph: "Soil pH",
    },
  },
};

const crops = [
  { slug: "apple", en: "Apple", bn: "আপেল", scientific: "Malus domestica", type: "fruit", emoji: "🍎", image: "apple.jpg" },
  { slug: "banana", en: "Banana", bn: "কলা", scientific: "Musa spp.", type: "fruit", emoji: "🍌", image: "banana.jpg" },
  { slug: "blackgram", en: "Black gram", bn: "মাষকলাই", scientific: "Vigna mungo", type: "pulse", emoji: "🫘", image: "blackgram.jpg" },
  { slug: "chickpea", en: "Chickpea", bn: "ছোলা", scientific: "Cicer arietinum", type: "pulse", emoji: "🫘", image: "chickpea.jpg" },
  { slug: "coconut", en: "Coconut", bn: "নারকেল", scientific: "Cocos nucifera", type: "fruit", emoji: "🥥", image: "coconut.jpg" },
  { slug: "coffee", en: "Coffee", bn: "কফি", scientific: "Coffea spp.", type: "cash", emoji: "☕", image: "coffee.jpg" },
  { slug: "cotton", en: "Cotton", bn: "তুলা", scientific: "Gossypium spp.", type: "cash", emoji: "☁️", image: "cotton.jpg" },
  { slug: "grapes", en: "Grapes", bn: "আঙুর", scientific: "Vitis vinifera", type: "fruit", emoji: "🍇", image: "grapes.jpg" },
  { slug: "jute", en: "Jute", bn: "পাট", scientific: "Corchorus spp.", type: "cash", emoji: "🌿", image: "jute.jpg" },
  { slug: "kidneybeans", en: "Kidney beans", bn: "রাজমা", scientific: "Phaseolus vulgaris", type: "pulse", emoji: "🫘", image: "kidneybeans.jpg" },
  { slug: "lentil", en: "Lentil", bn: "মসুর", scientific: "Lens culinaris", type: "pulse", emoji: "🫘", image: "lentil.png" },
  { slug: "maize", en: "Maize", bn: "ভুট্টা", scientific: "Zea mays", type: "cereal", emoji: "🌽", image: "maize.jpg" },
  { slug: "mango", en: "Mango", bn: "আম", scientific: "Mangifera indica", type: "fruit", emoji: "🥭", image: "mango.jpg" },
  { slug: "mothbeans", en: "Moth bean", bn: "মট", scientific: "Vigna aconitifolia", type: "pulse", emoji: "🫘", image: "mothbeans.jpg" },
  { slug: "mungbean", en: "Mung bean", bn: "মুগ", scientific: "Vigna radiata", type: "pulse", emoji: "🫘", image: "mungbean.jpg" },
  { slug: "muskmelon", en: "Muskmelon", bn: "খরমুজ", scientific: "Cucumis melo", type: "fruit", emoji: "🍈", image: "muskmelon.jpg" },
  { slug: "orange", en: "Orange", bn: "কমলা", scientific: "Citrus × sinensis", type: "fruit", emoji: "🍊", image: "orange.jpg" },
  { slug: "papaya", en: "Papaya", bn: "পেঁপে", scientific: "Carica papaya", type: "fruit", emoji: "🥭", image: "papaya.jpg" },
  { slug: "pigeonpeas", en: "Pigeon pea", bn: "অড়হর", scientific: "Cajanus cajan", type: "pulse", emoji: "🫘", image: "pigeonpeas.jpg" },
  { slug: "pomegranate", en: "Pomegranate", bn: "ডালিম", scientific: "Punica granatum", type: "fruit", emoji: "🍎", image: "pomegranate.jpg" },
  { slug: "rice", en: "Rice", bn: "ধান", scientific: "Oryza sativa", type: "cereal", emoji: "🌾", image: "rice.jpg" },
  { slug: "watermelon", en: "Watermelon", bn: "তরমুজ", scientific: "Citrullus lanatus", type: "fruit", emoji: "🍉", image: "watermelon.jpg" },
];

const exampleProfiles = {
  rice: { N: 94, P: 45, K: 42, temperature: 24.5, humidity: 81, ph: 6.4, rainfall: 210 },
  apple: { N: 25, P: 128, K: 195, temperature: 23.1, humidity: 90.2, ph: 5.9, rainfall: 115 },
  coffee: { N: 110, P: 45, K: 35, temperature: 26.5, humidity: 55, ph: 6.3, rainfall: 155 },
};
const featureNames = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"];

let language = "bn";
let activeFilter = "all";
let modelInfo = null;
let evaluation = null;
let lastPrediction = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = (key) => translations[language][key];

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = language === "bn"
    ? "AgroWise AI — ফসলের পরামর্শ"
    : "AgroWise AI — Crop Recommendation";
  $$("[data-i18n]").forEach((element) => {
    const translated = t(element.dataset.i18n);
    if (translated !== undefined) element.innerHTML = translated;
  });
  $$("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  $$("[data-i18n-alt]").forEach((element) => {
    element.alt = t(element.dataset.i18nAlt);
  });
  $$("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    const value = key === "menuOpen" && $(".menu-toggle").getAttribute("aria-expanded") === "true"
      ? t("menuClose")
      : t(key);
    element.setAttribute("aria-label", value);
  });
  $$(".language-button").forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  $$("[data-range-for]").forEach(updateRangeHint);
  renderCrops();
  renderEvaluation();
  renderImportance();
  updateHealthLabel();
  if (lastPrediction) showPrediction(lastPrediction);
}

function cropTypeLabel(type) {
  return t(type);
}

function renderCrops() {
  const search = ($("#crop-search").value || "").trim().toLocaleLowerCase();
  const filtered = crops.filter((crop) => {
    const matchesType = activeFilter === "all" || crop.type === activeFilter;
    const matchesSearch = [
      crop.en,
      crop.bn,
      crop.slug,
      crop.scientific,
    ].some((value) => value.toLocaleLowerCase().includes(search));
    return matchesType && matchesSearch;
  });

  $("#crop-grid").innerHTML = filtered.map((crop) => `
    <article class="crop-card">
      <div class="crop-photo">
        <img src="./assets/crops/${crop.image}" alt="${language === "bn" ? crop.bn : crop.en}" loading="lazy"
          onerror="this.hidden=true">
        <span class="crop-tag">${cropTypeLabel(crop.type)}</span>
        <span class="crop-emoji" aria-hidden="true">${crop.emoji}</span>
      </div>
      <div class="crop-card-body">
        <h3>${language === "bn" ? crop.bn : crop.en}<small>${language === "bn" ? crop.en : crop.bn}</small></h3>
        <p>${crop.scientific}</p>
      </div>
    </article>
  `).join("");
  $("#empty-search").hidden = filtered.length !== 0;
}

function updateRangeHint(element) {
  const feature = element.dataset.rangeFor;
  const range = modelInfo?.feature_ranges?.[feature];
  if (!range) {
    element.textContent = "";
    return;
  }
  const min = Number(range.min).toLocaleString(language === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: 1 });
  const max = Number(range.max).toLocaleString(language === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: 1 });
  element.textContent = `${t("rangeLabel")}: ${min}–${max}`;
}

function normalizeModelInfo(info) {
  if (!info || info.feature_ranges) return info;
  const featureRanges = Object.fromEntries(featureNames
    .filter((feature) => Number.isFinite(info.feature_min?.[feature]) && Number.isFinite(info.feature_max?.[feature]))
    .map((feature) => [feature, {
      min: info.feature_min[feature],
      max: info.feature_max[feature],
    }]));
  return { ...info, feature_ranges: featureRanges };
}

function renderEvaluation() {
  const models = evaluation?.evaluation?.models || [];
  const forest = models.find((item) => item.name === "Random Forest");
  if (!forest) return;

  $("#rf-accuracy").textContent = `${(forest.accuracy * 100).toFixed(2)}%`;
  const decisionTree = models.find((item) => item.name === "Decision Tree");
  const metrics = [
    { label: "Random Forest", value: forest.accuracy },
    { label: "Decision Tree", value: decisionTree?.accuracy || 0 },
    { label: t("metricsF1"), value: forest.f1_score },
    { label: t("metricsCV"), value: forest.cross_validation_macro_f1 },
  ];
  $("#model-bars").innerHTML = metrics.map((metric) => `
    <div class="metric-row">
      <span class="metric-label">${metric.label}</span>
      <span class="metric-track"><span style="width:${Math.min(metric.value * 100, 100)}%"></span></span>
      <span class="metric-value">${(metric.value * 100).toFixed(2)}%</span>
    </div>
  `).join("");
}

function renderImportance() {
  const list = modelInfo?.feature_importance || window.staticImportance || [];
  const sorted = [...list].sort((a, b) => b.importance - a.importance);
  const maxImportance = Math.max(...sorted.map((item) => item.importance), 0.0001);
  $("#importance-bars").innerHTML = sorted.map((item) => `
    <div class="importance-row">
      <span class="importance-label">${t("importances")[item.feature] || item.feature}</span>
      <span class="importance-track"><span style="width:${(item.importance / maxImportance) * 100}%"></span></span>
      <span class="importance-value">${(item.importance * 100).toFixed(1)}%</span>
    </div>
  `).join("");
}

function updateHealthLabel(isOnline = null) {
  const dot = $("#service-dot");
  const label = $("#service-label");
  if (isOnline === null) {
    dot.className = "service-dot";
    label.textContent = t("checkingStatus");
    return;
  }
  dot.className = `service-dot ${isOnline ? "online" : "offline"}`;
  label.textContent = isOnline ? t("onlineStatus") : t("offlineStatus");
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

async function loadProjectData() {
  const [staticInfo, staticMetrics, staticImportance, liveInfo] = await Promise.allSettled([
    fetch("./data/model_info.json").then((response) => response.ok ? response.json() : null),
    fetch("./data/evaluation_metrics.json").then((response) => response.ok ? response.json() : null),
    fetch("./data/feature_importance.json").then((response) => response.ok ? response.json() : null),
    fetchWithTimeout(`${API_BASE}/api/model-info`).then((response) => response.ok ? response.json() : null),
  ]);
  if (staticInfo.status === "fulfilled" && staticInfo.value) modelInfo = normalizeModelInfo(staticInfo.value);
  if (staticMetrics.status === "fulfilled" && staticMetrics.value) evaluation = staticMetrics.value;
  if (staticImportance.status === "fulfilled" && staticImportance.value) window.staticImportance = staticImportance.value;
  if (liveInfo.status === "fulfilled" && liveInfo.value) {
    modelInfo = normalizeModelInfo({ ...modelInfo, ...liveInfo.value });
    if (liveInfo.value.evaluation) {
      evaluation = {
        ...evaluation,
        dataset: liveInfo.value.dataset,
        evaluation: liveInfo.value.evaluation,
      };
    }
  }
  $$("[data-range-for]").forEach(updateRangeHint);
  renderEvaluation();
  renderImportance();
}

async function checkHealth() {
  updateHealthLabel();
  try {
    const response = await fetchWithTimeout(`${API_BASE}/api/health`, {}, 60000);
    const health = await response.json();
    updateHealthLabel(response.ok && health.model_ready === true);
  } catch {
    updateHealthLabel(false);
  }
}

function setFormMessage(message) {
  $("#form-message").textContent = message;
}

function clearPrediction() {
  lastPrediction = null;
  $("#result-placeholder").hidden = false;
  $("#result-content").hidden = true;
  $("#confidence-bar").style.width = "0%";
  $("#result-warning").hidden = true;
  $("#result-warning").textContent = "";
}

function validateForm() {
  let valid = true;
  const values = {};
  $$(".field", $("#recommendation-form")).forEach((field) => {
    const input = $("input", field);
    const value = input.value.trim();
    const error = $(".field-error", field);
    let message = "";
    if (!value) {
      message = t("fieldRequired");
    } else if (!Number.isFinite(input.valueAsNumber)) {
      message = t("fieldNumber");
    } else if (!input.checkValidity()) {
      message = t("fieldRange");
    }
    field.classList.toggle("invalid", Boolean(message));
    error.textContent = message;
    if (message) {
      valid = false;
    } else {
      values[input.name] = input.valueAsNumber;
    }
  });
  return valid ? values : null;
}

function showPrediction(body) {
  lastPrediction = body;
  const crop = crops.find((item) => item.slug === body.predicted_crop);
  $("#result-placeholder").hidden = true;
  $("#result-content").hidden = false;
  const cropName = $("#result-crop");
  cropName.replaceChildren();
  cropName.append(document.createTextNode(crop
    ? (language === "bn" ? crop.bn : crop.en)
    : String(body.predicted_crop)));
  if (crop) {
    const secondaryName = document.createElement("small");
    secondaryName.textContent = language === "bn" ? crop.en : crop.bn;
    cropName.append(secondaryName);
  }
  const confidence = Number.isFinite(body.probability) ? body.probability : null;
  $("#result-confidence").textContent = confidence === null ? "—" : `${(confidence * 100).toFixed(1)}%`;
  requestAnimationFrame(() => {
    $("#confidence-bar").style.width = confidence === null ? "0%" : `${Math.max(0, Math.min(100, confidence * 100))}%`;
  });
  const warnings = body.warnings || [];
  const warningBox = $("#result-warning");
  if (warnings.length) {
    warningBox.hidden = false;
    warningBox.textContent = t("warningOutside") + warnings.map((warning) => warning.feature).join(", ");
  } else {
    warningBox.hidden = true;
    warningBox.textContent = "";
  }
}

async function submitRecommendation(event) {
  event.preventDefault();
  setFormMessage("");
  const values = validateForm();
  if (!values) return;

  const button = $("#submit-button");
  button.disabled = true;
  $("span:first-child", button).textContent = t("calculating");
  try {
    const response = await fetchWithTimeout(`${API_BASE}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    }, 60000);
    let body;
    try {
      body = await response.json();
    } catch {
      throw new Error(t("unavailableMessage"));
    }
    if (!response.ok || body.success !== true) {
      if (response.status === 503) {
        throw new Error(t("unavailableMessage"));
      }
      if (body.fields) {
        for (const [name, message] of Object.entries(body.fields)) {
          if (name === "_request") continue;
          const field = $(`input[name="${name}"]`)?.closest(".field");
          if (field) {
            field.classList.add("invalid");
            $(".field-error", field).textContent = message;
          }
        }
      }
      throw new Error(body.message || t("submitError"));
    }
    showPrediction(body);
    if (body.warnings?.length) {
      setFormMessage(t("warningOutside") + body.warnings.map((warning) => warning.feature).join(", "));
    }
  } catch (error) {
    const unavailable = error.name === "AbortError" || error instanceof TypeError;
    setFormMessage(unavailable ? t("unavailableMessage") : error.message || t("submitError"));
  } finally {
    button.disabled = false;
    $("span:first-child", button).textContent = t("submitButton");
  }
}

function setupInteractions() {
  $$(".language-button").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  $$(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      $$(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
      renderCrops();
    });
  });
  $("#crop-search").addEventListener("input", renderCrops);
  $("#recommendation-form").addEventListener("submit", submitRecommendation);
  $("#example-select").addEventListener("change", (event) => {
    const profile = exampleProfiles[event.target.value];
    if (!profile) return;
    Object.entries(profile).forEach(([name, value]) => {
      $(`input[name="${name}"]`).value = value;
      $(`input[name="${name}"]`).closest(".field").classList.remove("invalid");
    });
    clearPrediction();
    setFormMessage("");
  });
  $$(".field input").forEach((input) => {
    input.addEventListener("input", () => {
      input.closest(".field").classList.remove("invalid");
      $(".field-error", input.closest(".field")).textContent = "";
      clearPrediction();
    });
  });

  const menuToggle = $(".menu-toggle");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
    $("#mobile-nav").hidden = !open;
  });
  $$("#mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      $("#mobile-nav").hidden = true;
    });
  });
}

$("#year").textContent = new Date().getFullYear();
setupInteractions();
renderCrops();
setLanguage(language);
checkHealth();
loadProjectData();
