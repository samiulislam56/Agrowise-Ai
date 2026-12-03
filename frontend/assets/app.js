const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);
const API_BASE = LOCAL_HOSTS.has(window.location.hostname)
  ? window.location.origin
  : "https://agrowise-ai-api.onrender.com";

const translations = {
  bn: {
    skip: "মূল কনটেন্টে যান",
    brandTag: "স্মার্ট কৃষির সহায়ক",
    workspaceLabel: "ওয়ার্কস্পেস",
    dashboardLabel: "গ্রীনহাউস পর্যবেক্ষণ",
    dashboardSubtitle: "Right Crop. Better Decisions.",
    navHome: "ওভারভিউ",
    navRecommend: "ফসলের পরামর্শ",
    navSoil: "মাটি বিশ্লেষণ",
    navCrops: "ফসল এক্সপ্লোরার",
    navInsights: "মডেল পারফরম্যান্স",
    navHow: "যেভাবে কাজ করে",
    navAbout: "প্রকল্প পরিচিতি",
    navAssistant: "AI সহায়ক",
    heroCarouselLabel: "মডেলে থাকা ফসলের ছবি",
    heroCarouselControls: "ফসলের ছবি নিয়ন্ত্রণ",
    heroCarouselIndicators: "ছবির স্লাইড বেছে নিন",
    heroCarouselPrevious: "আগের ফসলের ছবি",
    heroCarouselNext: "পরের ফসলের ছবি",
    heroCarouselPause: "ছবি বদল থামান",
    heroCarouselPlay: "ছবি বদল চালু করুন",
    heroCarouselShowSlide: "স্লাইড {number} দেখান",
    heroSlideCaption: "মডেলে থাকা ফসল",
    heroSeedlingKicker: "বীজ থেকে চারা",
    heroSeedlingName: "নতুন ফসলের শুরু",
    heroSeedlingAlt: "মাটির নিচে বীজ, শিকড় এবং মাটি ভেদ করে ওঠা চারার একটি চিত্র।",
    heroFarmlandKicker: "সবুজ কৃষিজমি",
    heroFarmlandTitle: "সবুজ কৃষিজমির বিস্তৃত দৃশ্য",
    heroFarmlandAlt: "সারিবদ্ধ সবুজ ফসলের ক্ষেত",
    heroGrowthKicker: "ফসলের বৃদ্ধি",
    heroGrowthTitle: "সুস্থ গাছ, সমৃদ্ধ ক্ষেত",
    heroGrowthAlt: "ফুল ও সবুজ পাতায় ভরা কফি গাছ",
    heroHarvestKicker: "সোনালি ফসল",
    heroHarvestTitle: "ধান কাটার মৌসুম",
    heroHarvestAlt: "পাকার সময় ধানের সোনালি শীষ",
    heroDiscoveryKicker: "ফসল অন্বেষণ",
    heroDiscoveryTitle: "বৈচিত্র্যময় কৃষির সম্ভাবনা",
    heroDiscoveryAlt: "মডেলে থাকা ফসলের একটি ফলের ক্লোজ-আপ",
    heroCarouselReducedMotion: "গতির পছন্দ অনুযায়ী স্বয়ংক্রিয় স্লাইড বন্ধ",
    chatTitle: "AgroWise সহায়ক",
    chatSubtitle: "মডেল ও সিস্টেম নিয়ে যাচাইকৃত তথ্য",
    chatGreeting: "আসসালামু আলাইকুম! আমি AgroWise AI সহায়ক। এই মডেল ও ওয়েবসাইট সিস্টেম নিয়ে প্রশ্ন করুন; অন্য বিষয়ে উত্তর দিতে পারি না।",
    chatTeaser: "আসসালামু আলাইকুম! মডেল নিয়ে কিছু জানতে চান?",
    chatButton: "প্রশ্ন করুন",
    chatOpen: "AgroWise সহায়ক খুলুন",
    chatClose: "চ্যাট বন্ধ করুন",
    chatSuggestions: "প্রস্তাবিত প্রশ্ন",
    chatPromptModel: "কোন মডেল ব্যবহার হয়েছে?",
    chatPromptFeatures: "কী কী তথ্য লাগে?",
    chatPromptClasses: "কোন ফসলগুলো আছে?",
    chatPromptAccuracy: "মডেলের পরীক্ষার ফল কী?",
    chatPromptPredict: "ফসলের পূর্বাভাস চাই",
    chatThinking: "মডেল ও ইনপুট যাচাই হচ্ছে…",
    chatInputLabel: "মডেল বা সিস্টেম নিয়ে প্রশ্ন",
    chatPlaceholder: "মডেল বা সিস্টেম নিয়ে প্রশ্ন করুন",
    chatSend: "প্রশ্ন পাঠান",
    chatDisclaimer: "প্রশ্ন ও ইনপুট AgroWise backend-এ প্রক্রিয়া হয়; chat history সংরক্ষণ করা হয় না।",
    chatModelAnswer: "এই ওয়েব অ্যাপটি প্রজেক্টে সংরক্ষিত প্রশিক্ষিত {model} classifier ব্যবহার করে। ওয়েবসাইট মডেলটি retrain করে না।",
    chatFeaturesAnswer: "মডেলটি এই সাতটি ইনপুট ব্যবহার করে: {features}।",
    chatClassesAnswer: "প্রশিক্ষিত মডেলে {count}টি ফসলের শ্রেণি আছে। Crop Explorer-এ তালিকাটি দেখুন।",
    chatDatasetAnswer: "নথিভুক্ত ডেটাসেটে {total}টি নমুনা; stratified 80/20 split-এ {training}টি training এবং {testing}টি test record ছিল।",
    chatAccuracyAnswer: "নথিভুক্ত held-out test set-এ {accuracy} accuracy ({correct}/{testing})। এটি ওই ডেটাসেটের ফল—বাস্তব জমিতে ফলনের নিশ্চয়তা নয়।",
    chatPredictionAnswer: "আমি ফসলের পূর্বাভাস তৈরি করি না। সাতটি মাটি/আবহাওয়ার মান Recommendation ফর্মে দিন—সেখানে অনুরোধটি বিদ্যমান trained model-এ যায়। ফল বিশেষজ্ঞের সঙ্গে যাচাই করুন।",
    chatLimitsAnswer: "এটি শিক্ষামূলক ডেটাসেট-ভিত্তিক শ্রেণিবিন্যাস। অঞ্চল, জাত, মাটির পূর্ণ পরীক্ষা, বাজার বা মৌসুমের সব প্রভাব মডেলটি জানে না; ফলন বা বাস্তব উপযোগিতার নিশ্চয়তা দেয় না।",
    chatOutOfScope: "আমি শুধু AgroWise-এর মডেল, ইনপুট, ফসলের শ্রেণি, ডেটাসেট, পরীক্ষার ফল ও prediction flow নিয়ে উত্তর দিই। এই বিষয়গুলোর বাইরে প্রশ্ন করবেন না।",
    chatDataUnavailable: "এই উত্তর দেওয়ার যাচাইকৃত মডেল তথ্য এখনো লোড হয়নি। একটু পরে আবার জিজ্ঞেস করুন।",
    chatServiceError: "চ্যাট সেবা এখন সাড়া দিচ্ছে না। সংযোগ যাচাই করে আবার চেষ্টা করুন।",
    sidebarCollapse: "সাইডবার ছোট করুন",
    sidebarExpand: "সাইডবার খুলুন",
    settingsOpen: "সেটিংস খুলুন",
    settingsClose: "সেটিংস বন্ধ করুন",
    settingsTitle: "সেটিংস",
    settingsEyebrow: "আপনার পছন্দ",
    themeLabel: "রঙের থিম",
    themeDescription: "এই ডিভাইসে আপনার পছন্দ সংরক্ষিত হবে।",
    themeSystem: "সিস্টেম",
    themeLight: "লাইট",
    themeDark: "ডার্ক",
    installTitle: "অ্যাপ ইনস্টল",
    installDescription: "সমর্থিত ব্রাউজারে হোম স্ক্রিনে যোগ করুন।",
    installButton: "ইনস্টল",
    installHelpTitle: "ইনস্টল বা অফলাইন ব্যবহার",
    installHelpText: "Chrome/Edge-এ Install বাটন বা ঠিকানার পাশের install চিহ্ন ব্যবহার করুন। iPhone/iPad-এ Share → Add to Home Screen বেছে নিন। আগে খোলা পৃষ্ঠা ও সংরক্ষিত asset অফলাইনে দেখা যেতে পারে; prediction-এর জন্য API সংযোগ লাগবে।",
    settingsPrivacy: "শুধু থিম পছন্দ এই ডিভাইসে রাখা হয়; চ্যাট ইতিহাস সংরক্ষণ করা হয় না।",
    themeStorageError: "এই ব্রাউজারে থিম পছন্দ সংরক্ষণ করা যায়নি।",
    installPromptError: "ব্রাউজারের ইনস্টল প্রম্পট খোলা যায়নি। মেনু থেকে ইনস্টল করুন।",
    preparingStatus: "মডেল প্রস্তুত হচ্ছে",
    backToTop: "ওপরে যান",
    dismissNotice: "বার্তা বন্ধ করুন",
    offlineNotice: "ইন্টারনেট সংযোগ নেই। আগে খোলা পৃষ্ঠা দেখা যেতে পারে; prediction-এর জন্য API লাগবে।",
    onlineNotice: "ইন্টারনেট সংযোগ ফিরে এসেছে।",
    updateNotice: "AgroWise-এর নতুন সংস্করণ প্রস্তুত।",
    updateButton: "এখন আপডেট",
    installReadyNotice: "AgroWise ইনস্টল করার জন্য প্রস্তুত।",
    installedNotice: "AgroWise এই ডিভাইসে ইনস্টল হয়েছে।",
    modelOverviewLabel: "নির্বাচিত মডেল",
    modelOverviewText: "সাতটি মাটি ও আবহাওয়ার বৈশিষ্ট্য থেকে ২২টি ফসলের শ্রেণি অনুমান করে।",
    modelDetails: "মডেলের তথ্য",
    fieldCardTitle: "জমির তথ্য, স্পষ্ট সিদ্ধান্ত",
    fieldCardText: "মডেল-ভিত্তিক শিক্ষামূলক পরামর্শ",
    dashboardSectionLabel: "AgroWise কৃষি পর্যবেক্ষণ ড্যাশবোর্ড",
    dashboardEyebrow: "AGROWISE FIELD MONITOR",
    dashboardTitle: "ক্ষেত পর্যবেক্ষণ",
    dashboardSubtitleText: "আপনার দেওয়া মাটি ও আবহাওয়ার মানের তাৎক্ষণিক preview।",
    dashboardJump: "পরিমাপ দিন",
    fieldSceneLabel: "কৃষি জমির আলোকচিত্ৰ স্লাইডশো",
    agriculturePrev: "আগের কৃষি দৃশ্য",
    agricultureNext: "পরের কৃষি দৃশ্য",
    agriculturePause: "স্লাইডশো থামান",
    agriculturePlay: "স্লাইডশো চালু করুন",
    agricultureIndicators: "কৃষি দৃশ্য নির্বাচন",
    slideRiceAlt: "বাংলাদেশের সবুজ ধানক্ষেত",
    slideMaizeAlt: "সুস্থ ভুট্টার ক্ষেত",
    slideMangoAlt: "আমের বাগান",
    slideCoffeeAlt: "কফি চাষের সবুজ চারা",
    slideJuteAlt: "পাট বা তন্তুশস্যের ক্ষেত",
    slidePomegranateAlt: "ফল গাছ ও পাকা বাগান",
    slideRiceKicker: "ধানের মাঠ",
    slideRiceTitle: "সবুজ ধানক্ষেত",
    slideMaizeKicker: "ভুট্টা",
    slideMaizeTitle: "সুস্থ ফসলের মাঠ",
    slideMangoKicker: "ফল বাগান",
    slideMangoTitle: "বৃক্ষসমৃদ্ধ বাগান",
    slideCoffeeKicker: "কফি",
    slideCoffeeTitle: "চারা ও পুষ্টি",
    slideJuteKicker: "তন্তু ফসল",
    slideJuteTitle: "উর্বর সবুজ চাষ",
    slidePomegranateKicker: "ফসলের ঋতু",
    slidePomegranateTitle: "উন্নত কৃষি",
    dashboardReadingsLabel: "ফর্মে দেওয়া মাটি ও আবহাওয়ার মান",
    dashboardInputEmpty: "এগুলো ফর্মের ইনপুটের preview—সেন্সর থেকে আসা live data নয়।",
    dashboardInputNote: "ফর্মে {count}/৭টি মান দেওয়া হয়েছে; prediction পেতে নিচে submit করুন।",
    dashboardModelTitle: "মডেলের অবস্থা",
    dashboardModelIntro: "মডেল ও সংযোগের যাচাইকৃত অবস্থা।",
    dashboardConnection: "API সংযোগ",
    dashboardModelType: "মডেল",
    dashboardFeatureCount: "ইনপুট বৈশিষ্ট্য",
    dashboardFeatureDetail: "মাটি ও আবহাওয়া",
    dashboardFlowTitle: "ইনপুট পর্যবেক্ষণ",
    dashboardFlowIntro: "আপনার দেওয়া মানের অগ্রগতি",
    dashboardFlowInput: "মাটি ও আবহাওয়ার ৭টি মান",
    dashboardFlowModel: "সংরক্ষিত Random Forest মডেল",
    dashboardFlowResult: "ফসলের পূর্বাভাস ও vote share",
    dashboardSensorNote: "কোনো sensor data নয়—সব মান আপনি ফর্মে দেন।",
    soilEyebrow: "আপনার জমির পরিমাপ",
    soilTitle: "মাটি ও জলবায়ু বিশ্লেষণ",
    soilIntro: "সর্বশেষ সফল পূর্বাভাসে পাঠানো মান এবং মডেলের পর্যবেক্ষিত প্রশিক্ষণ-সীমা।",
    soilEmpty: "এখনো কোনো ইনপুট জমা দেওয়া হয়নি",
    soilDisclaimer: "বারগুলো কেবল মডেলের প্রশিক্ষণ-সীমার তুলনা দেখায়; পুষ্টির ঘাটতি বা কৃষিবৈজ্ঞানিক উপযোগিতা নির্ণয় করে না।",
    soilValue: "আপনার মান",
    soilTrainingRange: "প্রশিক্ষণ সীমা",
    outsideRange: "সীমার বাইরে",
    resetForm: "ফর্ম মুছুন",
    loadExample: "নমুনা ডেটা দিন",
    exampleLoaded: "নমুনা ইনপুট ফর্মে যোগ হয়েছে। পূর্বাভাস পেতে Predict চাপুন।",
    stepsTitle: "যেভাবে কাজ করে",
    stepInputTitle: "পরিমাপ লিখুন",
    stepInputText: "মাটি ও আবহাওয়ার সাতটি মান দিন; নমুনা শুধু ফর্ম পূরণে সহায়তা করে।",
    stepModelTitle: "মডেল চালান",
    stepModelText: "বিদ্যমান Random Forest মডেল আপনার মানগুলো বিশ্লেষণ করে।",
    stepResultTitle: "ফল যাচাই করুন",
    stepResultText: "ফসলের পূর্বাভাস ও প্রশিক্ষণ-সীমার তুলনা দেখুন; স্থানীয় বিশেষজ্ঞের সঙ্গে যাচাই করুন।",
    mainNavigation: "প্রধান নেভিগেশন",
    mobileNavigation: "মোবাইল নেভিগেশন",
    languageLabel: "ভাষা",
    menuOpen: "মেনু খুলুন",
    menuClose: "মেনু বন্ধ করুন",
    searchAria: "ফসল খুঁজুন",
    heroEyebrow: "তথ্য-নির্ভর কৃষি · ২২টি ফসল",
    heroTitle: "AI দিয়ে আরও<br><em>স্মার্টভাবে চাষ</em> করুন",
    heroDescription: "মাটির পুষ্টি ও পরিবেশের তথ্যের ভিত্তিতে বুদ্ধিমান ফসলের পরামর্শ।",
    heroCta: "ফসলের পরামর্শ শুরু করুন",
    heroLink: "মডেল সম্পর্কে জানুন",
    heroProof: "প্রশিক্ষিত Random Forest মডেল · ৭টি মাটি ও আবহাওয়ার বৈশিষ্ট্য",
    heroPhotoKicker: "মাঠের ফসলের এক ঝলক",
    heroPhotoTitle: "তথ্য দিয়ে শুরু,",
    heroPhotoCaption: "স্থানীয় কৃষি-জ্ঞান দিয়ে যাচাই",
    heroImageAlt: "সবুজ কফি গাছের পাতার মাঝে সাদা ফুল",
    cropsCount: "ফসলের ধরন",
    accuracyLabel: "পরীক্ষার নির্ভুলতা",
    datasetFact: "ডেটাসেটের নমুনা",
    featuresFact: "ইনপুট বৈশিষ্ট্য",
    classesFact: "ফসলের শ্রেণি",
    trainingRecords: "প্রশিক্ষণ রেকর্ড",
    checkingStatus: "API যাচাই হচ্ছে",
    serviceFact: "লাইভ মডেল সংযোগ",
    recommendEyebrow: "জমির পরিমাপ · ৭টি মান",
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
    inputSummary: "পাঠানো ইনপুট",
    noDescription: "এই ফসল সম্পর্কে সংক্ষিপ্ত তথ্য শীঘ্রই যোগ করা হবে।",
    imageUnavailable: "ফসলের ছবি পাওয়া যায়নি",
    resultDisclaimer: "ফলাফলটি গবেষণামূলক পূর্বাভাস—স্থানীয় কৃষিবিদের পরামর্শ নিন।",
    warningOutside: "এই মানগুলো প্রশিক্ষণ ডেটার সীমার বাইরে: ",
    unavailableMessage: "পূর্বাভাস সেবা এখন সংযোগযোগ্য নয়। পরে আবার চেষ্টা করুন।",
    rateLimitedMessage: "অনেক অনুরোধ পাঠানো হয়েছে। একটু অপেক্ষা করে আবার চেষ্টা করুন।",
    apiMissingMessage: "API ঠিকানায় 404 এসেছে। Backend URL এবং route যাচাই করুন।",
    apiNotConfigured: "কোনো live API ঠিকানা সেট করা নেই। API_BASE-এ backend-এর HTTPS URL যোগ করুন।",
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
    workspaceLabel: "WORKSPACE",
    dashboardLabel: "Greenhouse monitoring",
    dashboardSubtitle: "Right Crop. Better Decisions.",
    navHome: "Overview",
    navRecommend: "Recommendation",
    navSoil: "Soil analysis",
    navCrops: "Crop explorer",
    navInsights: "Model performance",
    navHow: "How it works",
    navAbout: "About project",
    navAssistant: "AI assistant",
    heroCarouselLabel: "Photos of crops included in the model",
    heroCarouselControls: "Crop photo controls",
    heroCarouselIndicators: "Choose a photo slide",
    heroCarouselPrevious: "Previous crop photo",
    heroCarouselNext: "Next crop photo",
    heroCarouselPause: "Pause photo rotation",
    heroCarouselPlay: "Resume photo rotation",
    heroCarouselShowSlide: "Show slide {number}",
    heroSlideCaption: "A crop included in the model",
    heroSeedlingKicker: "Seed to sprout",
    heroSeedlingName: "A new crop begins",
    heroSeedlingAlt: "An illustration of a seed below the soil with roots and a young plant emerging above ground.",
    heroFarmlandKicker: "Green farmland",
    heroFarmlandTitle: "A broad green crop landscape",
    heroFarmlandAlt: "Rows of green crops across a field",
    heroGrowthKicker: "Crop growth",
    heroGrowthTitle: "Healthy plants, thriving fields",
    heroGrowthAlt: "Coffee plants with blossoms and green leaves",
    heroHarvestKicker: "Golden harvest",
    heroHarvestTitle: "Rice harvest season",
    heroHarvestAlt: "Golden rice heads ready for harvest",
    heroDiscoveryKicker: "Crop discovery",
    heroDiscoveryTitle: "Discover crop diversity",
    heroDiscoveryAlt: "A close-up of a fruit representing a crop supported by the model",
    heroCarouselReducedMotion: "Autoplay off for reduced motion",
    chatTitle: "AgroWise assistant",
    chatSubtitle: "Verified facts about this model and app",
    chatGreeting: "Assalamu alaikum! I'm the AgroWise AI assistant. Ask me about this model or website system; I can't answer unrelated topics.",
    chatTeaser: "Assalamu alaikum! Have a question about the model?",
    chatButton: "Ask a question",
    chatOpen: "Open the AgroWise assistant",
    chatClose: "Close chat",
    chatSuggestions: "Suggested questions",
    chatPromptModel: "Which model is used?",
    chatPromptFeatures: "What inputs are needed?",
    chatPromptClasses: "Which crops are included?",
    chatPromptAccuracy: "What were the test results?",
    chatPromptPredict: "Get a crop prediction",
    chatThinking: "Checking the model and inputs…",
    chatInputLabel: "Ask about the model or system",
    chatPlaceholder: "Ask about the model or system",
    chatSend: "Send question",
    chatDisclaimer: "Questions and inputs are processed by the AgroWise backend; chat history is not stored.",
    chatModelAnswer: "This web app uses the project's saved, trained {model} classifier. The website does not retrain the model.",
    chatFeaturesAnswer: "The model uses these seven inputs: {features}.",
    chatClassesAnswer: "The trained model contains {count} crop classes. See the Crop Explorer for the list.",
    chatDatasetAnswer: "The documented dataset has {total} records; the stratified 80/20 split used {training} training and {testing} test records.",
    chatAccuracyAnswer: "The documented held-out test-set accuracy is {accuracy} ({correct}/{testing}). This is a result on that dataset, not a guarantee of field performance or yield.",
    chatPredictionAnswer: "I don't generate crop predictions. Enter all seven soil/climate measurements in the Recommendation form; that request goes to the existing trained model. Verify the result with an agricultural expert.",
    chatLimitsAnswer: "This is a classification model based on an educational dataset. It does not account for every region, cultivar, full soil test, market, or season, and it cannot guarantee yield or real-world suitability.",
    chatOutOfScope: "I only answer questions about AgroWise's model, inputs, crop classes, dataset, evaluation, and prediction flow. Please keep questions within those topics.",
    chatDataUnavailable: "Verified model information for this answer hasn't loaded yet. Please try again shortly.",
    chatServiceError: "The chat service did not respond. Check your connection and try again.",
    sidebarCollapse: "Collapse sidebar",
    sidebarExpand: "Expand sidebar",
    settingsOpen: "Open settings",
    settingsClose: "Close settings",
    settingsTitle: "Settings",
    settingsEyebrow: "YOUR PREFERENCES",
    themeLabel: "Color theme",
    themeDescription: "Your preference is saved on this device.",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    installTitle: "Install app",
    installDescription: "Add AgroWise to your home screen in supported browsers.",
    installButton: "Install",
    installHelpTitle: "Install or use offline",
    installHelpText: "In Chrome/Edge, use the Install button or install icon near the address bar. On iPhone/iPad, choose Share → Add to Home Screen. Previously opened pages and cached assets may be available offline; predictions still require the API.",
    settingsPrivacy: "Only the theme preference is stored on this device; chat history is not saved.",
    themeStorageError: "This browser could not save the theme preference.",
    installPromptError: "The browser install prompt could not be opened. Try installing from the browser menu.",
    preparingStatus: "Model is preparing",
    backToTop: "Back to top",
    dismissNotice: "Dismiss message",
    offlineNotice: "No internet connection. Previously opened pages may still work; predictions require the API.",
    onlineNotice: "Internet connection restored.",
    updateNotice: "A new version of AgroWise is ready.",
    updateButton: "Update now",
    installReadyNotice: "AgroWise is ready to install.",
    installedNotice: "AgroWise has been installed on this device.",
    modelOverviewLabel: "SELECTED MODEL",
    modelOverviewText: "Maps seven soil and climate features to one of 22 crop classes.",
    modelDetails: "Model details",
    fieldCardTitle: "Field data. Clearer decisions.",
    fieldCardText: "An educational, model-based recommendation",
    dashboardSectionLabel: "AgroWise field monitoring dashboard",
    dashboardEyebrow: "AGROWISE FIELD MONITOR",
    dashboardTitle: "Field monitoring",
    dashboardSubtitleText: "An instant preview of the soil and climate values you enter.",
    dashboardJump: "Enter readings",
    fieldSceneLabel: "Agricultural landscape slideshow",
    agriculturePrev: "Previous agricultural scene",
    agricultureNext: "Next agricultural scene",
    agriculturePause: "Pause slideshow",
    agriculturePlay: "Play slideshow",
    agricultureIndicators: "Select agricultural scene",
    slideRiceAlt: "Green rice fields in Bangladesh",
    slideMaizeAlt: "Healthy maize field",
    slideMangoAlt: "Mango orchard",
    slideCoffeeAlt: "Green coffee plants",
    slideJuteAlt: "Jute or fiber crop field",
    slidePomegranateAlt: "Fruit trees and orchard",
    slideRiceKicker: "Rice fields",
    slideRiceTitle: "Green rice fields",
    slideMaizeKicker: "Maize",
    slideMaizeTitle: "Healthy crop fields",
    slideMangoKicker: "Orchard",
    slideMangoTitle: "Thriving fruit trees",
    slideCoffeeKicker: "Coffee",
    slideCoffeeTitle: "Growing plants",
    slideJuteKicker: "Fiber crops",
    slideJuteTitle: "Fertile green cultivation",
    slidePomegranateKicker: "Harvest season",
    slidePomegranateTitle: "Modern cultivation",
    dashboardReadingsLabel: "Soil and climate values entered in the form",
    dashboardInputEmpty: "This is a form preview—not live data from field sensors.",
    dashboardInputNote: "{count} of 7 values entered; submit below to request a prediction.",
    dashboardModelTitle: "Model status",
    dashboardModelIntro: "Verified status for the model and API connection.",
    dashboardConnection: "API connection",
    dashboardModelType: "Model",
    dashboardFeatureCount: "Input features",
    dashboardFeatureDetail: "Soil and climate",
    dashboardFlowTitle: "Input overview",
    dashboardFlowIntro: "Progress of your submitted values",
    dashboardFlowInput: "Seven soil and climate values",
    dashboardFlowModel: "Saved Random Forest model",
    dashboardFlowResult: "Crop prediction and vote share",
    dashboardSensorNote: "No sensor feed is connected; values come from your form.",
    soilEyebrow: "YOUR FIELD MEASUREMENTS",
    soilTitle: "Soil & climate analysis",
    soilIntro: "Values from your latest successful prediction, compared with the model's observed training ranges.",
    soilEmpty: "No submitted inputs yet",
    soilDisclaimer: "Bars compare values only with the model's training ranges; they do not diagnose nutrient deficiency or agronomic suitability.",
    soilValue: "Your value",
    soilTrainingRange: "Training range",
    outsideRange: "Outside range",
    resetForm: "Reset form",
    loadExample: "Load example data",
    exampleLoaded: "Example values were loaded into the form. Select Predict to request a recommendation.",
    stepsTitle: "How the workflow works",
    stepInputTitle: "Enter measurements",
    stepInputText: "Provide seven soil and climate values; samples only help fill the form.",
    stepModelTitle: "Run the model",
    stepModelText: "The existing trained Random Forest evaluates the submitted values.",
    stepResultTitle: "Review the result",
    stepResultText: "See the crop prediction and training-range comparison, then check with a local expert.",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    languageLabel: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    searchAria: "Search crops",
    heroEyebrow: "Data-informed agriculture · 22 crops",
    heroTitle: "Grow Smarter<br><em>with AI</em>",
    heroDescription: "Intelligent crop recommendations based on soil nutrients and environmental conditions.",
    heroCta: "Start crop recommendation",
    heroLink: "Explore the model",
    heroProof: "Trained Random Forest · 7 soil and climate features",
    heroPhotoKicker: "A closer look at the field",
    heroPhotoTitle: "Start with data,",
    heroPhotoCaption: "validate with local agronomic knowledge",
    heroImageAlt: "White coffee blossoms among lush green leaves",
    cropsCount: "crop classes",
    accuracyLabel: "test accuracy",
    datasetFact: "dataset samples",
    featuresFact: "input features",
    classesFact: "crop classes",
    trainingRecords: "training records",
    checkingStatus: "Checking API",
    serviceFact: "Live model connection",
    recommendEyebrow: "FIELD READINGS · 7 values",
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
    inputSummary: "Submitted inputs",
    noDescription: "A short crop description will be added soon.",
    imageUnavailable: "Crop image unavailable",
    resultDisclaimer: "This is a research prediction—please check with a local agricultural expert.",
    warningOutside: "These values are outside the training-data range: ",
    unavailableMessage: "The prediction service is not reachable right now. Please try again later.",
    rateLimitedMessage: "There have been too many requests. Wait a moment and try again.",
    apiMissingMessage: "The API URL returned 404. Check the configured backend URL and route.",
    apiNotConfigured: "No live API URL is configured. Set the backend HTTPS URL in API_BASE.",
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
  { slug: "lentil", en: "Lentil", bn: "মসুর", scientific: "Lens culinaris", type: "pulse", emoji: "🫘", image: "lentil.jpg" },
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

const cropDescriptions = {
  rice: { en: "A staple cereal crop grown widely across Bangladesh.", bn: "বাংলাদেশে ব্যাপকভাবে চাষ হওয়া প্রধান খাদ্যশস্য।" },
  maize: { en: "A grain crop used for food, feed, and other products.", bn: "খাদ্য, পশুখাদ্য ও নানা পণ্যে ব্যবহৃত একটি শস্য।" },
  chickpea: { en: "A pulse crop also known as gram or garbanzo bean.", bn: "ছোলা নামে পরিচিত একটি ডালজাতীয় ফসল।" },
  kidneybeans: { en: "A common edible pulse in the bean family.", bn: "শিমজাতীয় পরিবারের একটি পরিচিত খাদ্য ডাল।" },
  pigeonpeas: { en: "A perennial legume cultivated for its edible seeds.", bn: "খাদ্যযোগ্য বীজের জন্য চাষ করা বহুবর্ষজীবী ডালজাতীয় উদ্ভিদ।" },
  mothbeans: { en: "A drought-tolerant legume grown for food and fodder.", bn: "খাদ্য ও পশুখাদ্যের জন্য চাষ করা খরা-সহনশীল ডাল।" },
  mungbean: { en: "A pulse crop valued for its edible green seeds.", bn: "খাদ্যযোগ্য সবুজ বীজের জন্য পরিচিত একটি ডালজাতীয় ফসল।" },
  blackgram: { en: "A pulse crop commonly called black gram or urad.", bn: "মাষকলাই বা উড়দ নামে পরিচিত একটি ডালজাতীয় ফসল।" },
  lentil: { en: "A small-seeded pulse used in many everyday dishes.", bn: "দৈনন্দিন নানা খাবারে ব্যবহৃত ছোট বীজের ডাল।" },
  pomegranate: { en: "A fruit-bearing shrub known for its seeded fruit.", bn: "বীজসমৃদ্ধ ফলের জন্য পরিচিত একটি ফলদ গুল্ম।" },
  banana: { en: "A tropical fruit crop grown in warm regions.", bn: "উষ্ণ অঞ্চলে চাষ করা একটি গ্রীষ্মমণ্ডলীয় ফল।" },
  mango: { en: "A tropical fruit tree widely cultivated in Bangladesh.", bn: "বাংলাদেশে ব্যাপকভাবে চাষ হওয়া গ্রীষ্মমণ্ডলীয় ফলের গাছ।" },
  grapes: { en: "A climbing vine cultivated in bunches for fresh fruit and raisins.", bn: "তাজা ফল ও কিশমিশের জন্য গুচ্ছাকারে চাষ করা লতানো উদ্ভিদ।" },
  watermelon: { en: "A warm-season vine grown for its large, juicy fruit.", bn: "বড় ও রসালো ফলের জন্য গরম মৌসুমে চাষ করা লতানো উদ্ভিদ।" },
  muskmelon: { en: "A warm-season melon crop in the gourd family.", bn: "কুমড়াজাতীয় পরিবারের গরম মৌসুমের একটি তরমুজ।" },
  apple: { en: "A temperate fruit grown on deciduous trees.", bn: "নাতিশীতোষ্ণ অঞ্চলের পত্রঝরা গাছে জন্মানো একটি ফল।" },
  orange: { en: "A citrus fruit grown on evergreen trees.", bn: "চিরসবুজ গাছে জন্মানো সাইট্রাসজাতীয় ফল।" },
  papaya: { en: "A tropical fruit grown on a fast-growing tree-like plant.", bn: "দ্রুতবর্ধনশীল বৃক্ষসদৃশ উদ্ভিদে জন্মানো গ্রীষ্মমণ্ডলীয় ফল।" },
  coconut: { en: "A tropical palm cultivated for its versatile fruit.", bn: "বহুমুখী ফলের জন্য চাষ করা গ্রীষ্মমণ্ডলীয় পামজাতীয় গাছ।" },
  cotton: { en: "A fiber crop cultivated for the natural textile fiber in its bolls.", bn: "বোলের প্রাকৃতিক তন্তুর জন্য চাষ করা একটি আঁশ ফসল।" },
  jute: { en: "A bast-fiber crop important to Bangladesh's agricultural heritage.", bn: "বাংলাদেশের কৃষি-ঐতিহ্যে গুরুত্বপূর্ণ একটি পাটজাতীয় আঁশ ফসল।" },
  coffee: { en: "A tropical crop cultivated for the seeds used to make coffee.", bn: "কফি তৈরির বীজের জন্য চাষ করা গ্রীষ্মমণ্ডলীয় ফসল।" },
};

const exampleProfiles = {
  rice: { N: 94, P: 45, K: 42, temperature: 24.5, humidity: 81, ph: 6.4, rainfall: 210 },
  apple: { N: 25, P: 128, K: 195, temperature: 23.1, humidity: 90.2, ph: 5.9, rainfall: 115 },
  coffee: { N: 110, P: 45, K: 35, temperature: 26.5, humidity: 55, ph: 6.3, rainfall: 155 },
};
const featureNames = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"];
const heroSlideSlugs = ["seedling", "maize", "coffee", "rice", "mango"];
const heroSlideText = {
  maize: { kicker: "heroFarmlandKicker", title: "heroFarmlandTitle", alt: "heroFarmlandAlt" },
  seedling: { kicker: "heroSeedlingKicker", title: "heroSeedlingName", alt: "heroSeedlingAlt" },
  coffee: { kicker: "heroGrowthKicker", title: "heroGrowthTitle", alt: "heroGrowthAlt" },
  rice: { kicker: "heroHarvestKicker", title: "heroHarvestTitle", alt: "heroHarvestAlt" },
  mango: { kicker: "heroDiscoveryKicker", title: "heroDiscoveryTitle", alt: "heroDiscoveryAlt" },
};
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const systemThemePreference = window.matchMedia("(prefers-color-scheme: dark)");

let language = "bn";
let activeFilter = "all";
let modelInfo = null;
let evaluation = null;
let lastPrediction = null;
let heroSlideIndex = 0;
let heroAutoplayPaused = reducedMotionPreference.matches;
let heroAutoplayExplicitResume = false;
let heroAutoplayTimer = null;
let heroAutoplayRemaining = null;
let heroAutoplayDeadline = 0;
let heroSwapTimer = null;
let heroPreload = null;
let heroSlideRequestId = 0;
let assistantPredictionState = { active: false, inputs: {} };
let chatRequestPending = false;
let sidebarCollapsed = false;
let predictionRequestController = null;
let predictionRequestId = 0;
const predictionResponseCache = new Map();
let deferredInstallPrompt = null;
let waitingServiceWorker = null;
let serviceWorkerReloading = false;
let apiHealthState = "checking";
let cropImageObserver = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = (key) => translations[language][key];

function getHeroCrop() {
  const slug = heroSlideSlugs[heroSlideIndex];
  return slug === "seedling" ? null : crops.find((crop) => crop.slug === slug);
}

function loadHeroImage(crop) {
  const src = new URL(`./assets/crops/${crop.image}`, document.baseURI).href;
  const activeImage = $("#hero-crop-image");
  if (activeImage.currentSrc === src && activeImage.complete && activeImage.naturalWidth > 0) {
    return Promise.resolve(activeImage);
  }
  if (heroPreload?.src === src) return heroPreload.promise;

  const image = new Image();
  image.decoding = "async";
  image.fetchPriority = "low";
  const promise = new Promise((resolve, reject) => {
    const loaded = () => {
      const decoded = typeof image.decode === "function"
        ? image.decode().catch(() => undefined)
        : Promise.resolve();
      decoded.then(() => resolve(image));
    };
    image.addEventListener("load", loaded, { once: true });
    image.addEventListener("error", () => reject(new Error("Hero image failed to load.")), { once: true });
    image.src = src;
    if (image.complete && image.naturalWidth > 0) loaded();
  });
  heroPreload = { src, promise };
  promise.catch(() => {
    if (heroPreload?.src === src) heroPreload = null;
  });
  return promise;
}

function preloadNextHeroImage() {
  const nextSlug = heroSlideSlugs[(heroSlideIndex + 1) % heroSlideSlugs.length];
  if (nextSlug === "seedling") return;
  const crop = crops.find((item) => item.slug === nextSlug);
  if (crop) loadHeroImage(crop).catch(() => undefined);
}

function renderHeroSlideContent() {
  const slug = heroSlideSlugs[heroSlideIndex];
  const isSeedling = slug === "seedling";
  const slideText = heroSlideText[slug];
  const crop = getHeroCrop();
  if (!isSeedling && !crop) return;
  const image = $("#hero-crop-image");
  const seedScene = $("#hero-seed-scene");
  $("#hero-seed-title").textContent = t(slideText.kicker);
  seedScene.hidden = !isSeedling;
  seedScene.setAttribute("aria-hidden", String(!isSeedling));
  seedScene.classList.remove("is-growing");
  if (isSeedling) {
    void seedScene.offsetWidth;
    seedScene.classList.add("is-growing");
  }
  image.hidden = isSeedling;
  $("#hero-crop-name").textContent = t(slideText.title);
  $("#hero-crop-category").textContent = t(slideText.kicker);
  if (isSeedling) {
    seedScene.setAttribute("aria-label", t(slideText.alt));
  } else {
    image.src = `./assets/crops/${crop.image}`;
    image.alt = t(slideText.alt);
  }
  $("#hero-slide-count").textContent =
    `${String(heroSlideIndex + 1).padStart(2, "0")} / ${String(heroSlideSlugs.length).padStart(2, "0")}`;
  const progress = $("#hero-carousel-progress-bar");
  progress.style.animation = "none";
  progress.style.animationDuration = `${getHeroSlideDuration()}ms`;
  progress.style.animationPlayState = heroAutoplayPaused ? "paused" : "running";
  if (!reducedMotionPreference.matches) {
    void progress.offsetWidth;
    progress.style.animation = `hero-slide-progress ${getHeroSlideDuration()}ms linear forwards`;
    progress.style.animationPlayState = heroAutoplayPaused ? "paused" : "running";
  }
  $$(".hero-carousel-indicators button").forEach((button, index) => {
    const active = index === heroSlideIndex;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
    button.setAttribute(
      "aria-label",
      t("heroCarouselShowSlide").replace("{number}", String(index + 1)),
    );
  });
}

function updateHeroCarouselLabels() {
  const pauseButton = $("#hero-carousel-pause");
  if (!pauseButton) return;
  const reducedMotion = reducedMotionPreference.matches;
  pauseButton.disabled = reducedMotion;
  pauseButton.textContent = heroAutoplayPaused ? "▶" : "Ⅱ";
  pauseButton.setAttribute(
    "aria-label",
    t(reducedMotion ? "heroCarouselReducedMotion" : heroAutoplayPaused ? "heroCarouselPlay" : "heroCarouselPause"),
  );
  pauseButton.setAttribute("aria-pressed", String(heroAutoplayPaused));
}

async function changeHeroSlide(index, animate = true) {
  const nextIndex = (index + heroSlideSlugs.length) % heroSlideSlugs.length;
  if (nextIndex === heroSlideIndex) return;
  stopHeroAutoplay();
  heroAutoplayRemaining = null;
  const requestId = ++heroSlideRequestId;
  window.clearTimeout(heroSwapTimer);
  const nextSlug = heroSlideSlugs[nextIndex];
  if (nextSlug !== "seedling") {
    const nextCrop = crops.find((crop) => crop.slug === nextSlug);
    if (!nextCrop) {
      startHeroAutoplay();
      return;
    }
    try {
      await loadHeroImage(nextCrop);
    } catch {
      startHeroAutoplay();
      return;
    }
  }
  if (requestId !== heroSlideRequestId) return;

  const updateSlide = () => {
    stopHeroAutoplay();
    heroSlideIndex = nextIndex;
    heroAutoplayRemaining = null;
    renderHeroSlideContent();
    preloadNextHeroImage();
    startHeroAutoplay();
  };
  window.clearTimeout(heroSwapTimer);
  const photo = $("#hero-carousel");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!animate || reducedMotion) {
    photo.classList.remove("is-transitioning");
    updateSlide();
    return;
  }
  photo.classList.add("is-transitioning");
  heroSwapTimer = window.setTimeout(() => {
    if (requestId !== heroSlideRequestId) return;
    updateSlide();
    requestAnimationFrame(() => photo.classList.remove("is-transitioning"));
  }, 220);
}

function stopHeroAutoplay() {
  if (heroAutoplayTimer !== null) {
    window.clearTimeout(heroAutoplayTimer);
    heroAutoplayRemaining = Math.max(0, heroAutoplayDeadline - Date.now());
  }
  heroAutoplayTimer = null;
  $("#hero-carousel-progress-bar").style.animationPlayState = "paused";
}

function getHeroSlideDuration() {
  return heroSlideSlugs[heroSlideIndex] === "seedling" ? 12000 : 5600;
}

function startHeroAutoplay() {
  const photo = $("#hero-carousel");
  const interactionShouldPause = !heroAutoplayExplicitResume &&
    photo && (photo.matches(":hover") || photo.contains(document.activeElement));
  if (heroAutoplayPaused || reducedMotionPreference.matches || document.hidden || !photo || interactionShouldPause) {
    $("#hero-carousel-progress-bar").style.animationPlayState = "paused";
    return;
  }
  if (heroAutoplayTimer !== null) return;
  const delay = heroAutoplayRemaining ?? getHeroSlideDuration();
  heroAutoplayRemaining = delay;
  heroAutoplayDeadline = Date.now() + delay;
  $("#hero-carousel-progress-bar").style.animationPlayState = "running";
  heroAutoplayTimer = window.setTimeout(() => {
    heroAutoplayTimer = null;
    heroAutoplayRemaining = null;
    changeHeroSlide(heroSlideIndex + 1);
  }, delay);
}

function setupHeroCarousel() {
  const photo = $("#hero-carousel");
  if (!photo || photo.closest(".hero")?.hidden) return;
  renderHeroSlideContent();
  updateHeroCarouselLabels();
  preloadNextHeroImage();
  $("#hero-carousel-prev").addEventListener("click", () => changeHeroSlide(heroSlideIndex - 1));
  $("#hero-carousel-next").addEventListener("click", () => changeHeroSlide(heroSlideIndex + 1));
  $$(".hero-carousel-indicators button").forEach((button) => {
    button.addEventListener("click", () => changeHeroSlide(Number(button.dataset.heroSlide)));
  });
  $("#hero-carousel-pause").addEventListener("click", () => {
    heroAutoplayPaused = !heroAutoplayPaused;
    heroAutoplayExplicitResume = !heroAutoplayPaused;
    updateHeroCarouselLabels();
    if (heroAutoplayPaused) stopHeroAutoplay();
    else startHeroAutoplay();
  });
  photo.addEventListener("mouseenter", () => {
    if (!heroAutoplayExplicitResume) stopHeroAutoplay();
  });
  photo.addEventListener("mouseleave", startHeroAutoplay);
  photo.addEventListener("focusin", () => {
    if (!heroAutoplayExplicitResume) stopHeroAutoplay();
  });
  photo.addEventListener("focusout", () => requestAnimationFrame(startHeroAutoplay));
  photo.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeHeroSlide(heroSlideIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      changeHeroSlide(heroSlideIndex + 1);
    } else if (event.target === photo && event.code === "Space") {
      event.preventDefault();
      $("#hero-carousel-pause").click();
    }
  });
  let touchStart = null;
  photo.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || event.target.closest("button")) return;
    touchStart = { x: event.clientX, y: event.clientY };
  });
  photo.addEventListener("pointerup", (event) => {
    if (!touchStart || event.pointerType !== "touch") return;
    const deltaX = event.clientX - touchStart.x;
    const deltaY = event.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    changeHeroSlide(heroSlideIndex + (deltaX < 0 ? 1 : -1));
  });
  photo.addEventListener("pointercancel", () => {
    touchStart = null;
  });
  const updateMotionPreference = (event) => {
    heroAutoplayPaused = event.matches;
    if (event.matches) heroAutoplayExplicitResume = false;
    if (event.matches) stopHeroAutoplay();
    else startHeroAutoplay();
    updateHeroCarouselLabels();
  };
  if (typeof reducedMotionPreference.addEventListener === "function") {
    reducedMotionPreference.addEventListener("change", updateMotionPreference);
  } else {
    reducedMotionPreference.addListener(updateMotionPreference);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopHeroAutoplay();
    else startHeroAutoplay();
  });
  startHeroAutoplay();
}

function appendAssistantMessage(text, kind) {
  const message = document.createElement("div");
  message.className = `assistant-message ${kind === "user" ? "user-message" : "assistant-reply"}`;
  if (kind !== "user") {
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "AW";
    message.append(avatar);
  }
  const content = document.createElement("p");
  content.textContent = text;
  message.append(content);
  const messages = $("#assistant-messages");
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
  return message;
}

async function submitAssistantQuestion(question) {
  const text = question.trim();
  if (!text || chatRequestPending) return;
  appendAssistantMessage(text, "user");
  const pendingMessage = appendAssistantMessage(t("chatThinking"), "assistant");
  const input = $("#assistant-input");
  const sendButton = $(".assistant-form button");
  chatRequestPending = true;
  input.disabled = true;
  sendButton.disabled = true;
  $("#assistant-messages").setAttribute("aria-busy", "true");
  try {
    const response = await fetchWithTimeout(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        message: text,
        language,
        prediction_active: assistantPredictionState.active,
        prediction_inputs: assistantPredictionState.inputs,
      }),
    }, 60000);
    let body;
    try {
      body = await response.json();
    } catch {
      throw new Error(t("chatServiceError"));
    }
    pendingMessage.remove();
    if (body.prediction_state && typeof body.prediction_state.active === "boolean") {
      assistantPredictionState = {
        active: body.prediction_state.active,
        inputs: body.prediction_state.inputs || {},
      };
    }
    if (response.status === 503 && typeof body.reply === "string") {
      appendAssistantMessage(body.reply, "assistant");
      return;
    }
    if (!response.ok || body.success !== true || typeof body.reply !== "string") {
      throw new Error(body.message || t("chatServiceError"));
    }
    if (body.prediction?.success === true) {
      cancelPredictionRequest();
      const prediction = body.prediction;
      featureNames.forEach((feature) => {
        const field = $(`input[name="${feature}"]`);
        field.value = prediction.inputs[feature];
        field.closest(".field").classList.remove("invalid");
        $(".field-error", field.closest(".field")).textContent = "";
      });
      $("#example-select").value = "";
      setFormMessage("");
      showPrediction(prediction);
    }
    appendAssistantMessage(body.reply, "assistant");
  } catch (error) {
    pendingMessage.remove();
    const unavailable = error.name === "AbortError" || error instanceof TypeError;
    appendAssistantMessage(
      unavailable ? t("chatServiceError") : error.message || t("chatServiceError"),
      "assistant",
    );
  } finally {
    chatRequestPending = false;
    input.disabled = false;
    sendButton.disabled = false;
    $("#assistant-messages").setAttribute("aria-busy", "false");
    input.focus();
  }
}

function setupAssistant() {
  const panel = $("#assistant-panel");
  const toggle = $("#assistant-toggle");
  const teaser = $("#assistant-teaser");
  const setOpen = (open) => {
    panel.hidden = !open;
    teaser.hidden = open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "chatClose" : "chatOpen"));
    if (open) $("#assistant-input").focus();
    else toggle.focus();
  };
  toggle.addEventListener("click", () => setOpen(panel.hidden));
  $$("[data-open-assistant]").forEach((button) => {
    button.addEventListener("click", () => {
      const sidebar = $("#app-sidebar");
      sidebar.classList.remove("sidebar-open");
      sidebar.setAttribute("aria-hidden", String(window.matchMedia("(max-width: 800px)").matches));
      $(".menu-toggle").setAttribute("aria-expanded", "false");
      $(".menu-toggle").setAttribute("aria-label", t("menuOpen"));
      setOpen(true);
    });
  });
  $("#assistant-close").addEventListener("click", () => setOpen(false));
  $("#assistant-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#assistant-input");
    const question = input.value;
    input.value = "";
    submitAssistantQuestion(question);
  });
  $$(".assistant-suggestions button").forEach((button) => {
    button.addEventListener("click", () => submitAssistantQuestion(t(button.dataset.i18n)));
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = language === "bn"
    ? "AgroWise AI — Grow Beyond Possibilities"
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
      : key === "chatOpen" && !$("#assistant-panel").hidden
        ? t("chatClose")
        : key === "sidebarCollapse" && sidebarCollapsed
          ? t("sidebarExpand")
        : t(key);
    element.setAttribute("aria-label", value);
  });
  updateSidebarToggle();
  $$(".language-button").forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderHeroSlideContent();
  updateHeroCarouselLabels();
  $$("[data-range-for]").forEach(updateRangeHint);
  renderCrops();
  renderEvaluation();
  renderImportance();
  updateHealthLabel();
  renderSoilAnalysis(lastPrediction?.inputs || null);
  updateDashboardReadouts();
  if (lastPrediction) showPrediction(lastPrediction);
}

function updateSidebarToggle() {
  const button = $(".sidebar-toggle");
  if (!button) return;
  const label = t(sidebarCollapsed ? "sidebarExpand" : "sidebarCollapse");
  button.setAttribute("aria-expanded", String(!sidebarCollapsed));
  button.setAttribute("aria-label", label);
  $("span:first-child", button).textContent = sidebarCollapsed ? "⇥" : "⇤";
  $(".sr-only", button).textContent = label;
  $$(".sidebar-link").forEach((link) => {
    const text = $("[data-i18n]", link);
    if (text) link.title = text.textContent.trim();
  });
}

function cropTypeLabel(type) {
  return t(type);
}

function renderCrops() {
  cropImageObserver?.disconnect();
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
        <img data-src="./assets/crops/${crop.image}" alt="${language === "bn" ? crop.bn : crop.en}" loading="lazy" decoding="async"
          onerror="this.hidden=true">
        <span class="crop-tag">${cropTypeLabel(crop.type)}</span>
        <span class="crop-emoji" aria-hidden="true">${crop.emoji}</span>
      </div>
      <div class="crop-card-body">
        <h3>${language === "bn" ? crop.bn : crop.en}<small>${language === "bn" ? crop.en : crop.bn}</small></h3>
        <p>${cropDescriptions[crop.slug]?.[language] || crop.scientific}</p>
      </div>
    </article>
  `).join("");
  const cropImages = $$("#crop-grid img[data-src]");
  if (!cropImageObserver) {
    cropImages.forEach((image) => {
      image.src = image.dataset.src;
      image.removeAttribute("data-src");
    });
  } else {
    cropImages.forEach((image) => cropImageObserver.observe(image));
  }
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

function updateHealthLabel(state = apiHealthState) {
  apiHealthState = state;
  const dot = $("#service-dot");
  const label = $("#service-label");
  const sidebarDot = $("#sidebar-service-dot");
  const sidebarLabel = $("#sidebar-service-label");
  const overviewStatus = $("#overview-model-status");
  const overviewDot = $("#overview-model-dot");
  const textKey = state === true
    ? "onlineStatus"
    : state === false
      ? "offlineStatus"
      : state === "preparing"
        ? "preparingStatus"
        : "checkingStatus";
  const dotClass = state === true ? "online" : state === false ? "offline" : "";
  dot.className = `service-dot ${dotClass}`.trim();
  label.textContent = t(textKey);
  sidebarDot.className = `service-dot ${dotClass}`.trim();
  sidebarLabel.textContent = t(textKey);
  overviewStatus.textContent = t(textKey);
  overviewDot.className = `service-dot ${dotClass}`.trim();
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  const externalSignal = options.signal;
  const abortFromCaller = () => controller.abort();
  if (externalSignal?.aborted) controller.abort();
  else externalSignal?.addEventListener("abort", abortFromCaller, { once: true });
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
    externalSignal?.removeEventListener("abort", abortFromCaller);
  }
}

async function loadProjectData() {
  const [staticInfo, staticMetrics, staticImportance] = await Promise.allSettled([
    fetch("./data/model_info.json").then((response) => response.ok ? response.json() : null),
    fetch("./data/evaluation_metrics.json").then((response) => response.ok ? response.json() : null),
    fetch("./data/feature_importance.json").then((response) => response.ok ? response.json() : null),
  ]);
  if (staticInfo.status === "fulfilled" && staticInfo.value) modelInfo = normalizeModelInfo(staticInfo.value);
  if (staticMetrics.status === "fulfilled" && staticMetrics.value) evaluation = staticMetrics.value;
  if (staticImportance.status === "fulfilled" && staticImportance.value) window.staticImportance = staticImportance.value;
  $$("[data-range-for]").forEach(updateRangeHint);
  renderEvaluation();
  renderImportance();
  renderSoilAnalysis(lastPrediction?.inputs || null);
}

async function checkHealth() {
  updateHealthLabel("checking");
  if (!API_BASE) {
    updateHealthLabel(false);
    return;
  }
  const preparingTimer = window.setTimeout(() => updateHealthLabel("preparing"), 3000);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetchWithTimeout(
        `${API_BASE}/api/health`,
        { cache: "no-store" },
        15000,
      );
      const health = await response.json();
      if (response.ok && health.model_ready === true) {
        updateHealthLabel(true);
        window.clearTimeout(preparingTimer);
        return;
      }
    } catch {
      if (attempt === 2) break;
    }
    if (attempt < 2) {
      await new Promise((resolve) => window.setTimeout(resolve, 1200 * (attempt + 1)));
    }
  }
  window.clearTimeout(preparingTimer);
  updateHealthLabel(false);
}

function showNotice(message, actionLabel = "", action = null) {
  const notice = $("#app-notice");
  const actionButton = $("#app-notice-action");
  $("#app-notice-message").textContent = message;
  actionButton.hidden = !actionLabel;
  actionButton.textContent = actionLabel;
  actionButton.onclick = action;
  notice.hidden = false;
}

function hideNotice() {
  $("#app-notice").hidden = true;
}

function updateThemeColor() {
  const systemDark = systemThemePreference.matches;
  const dark = document.documentElement.dataset.theme === "dark" ||
    (document.documentElement.dataset.theme === "system" && systemDark);
  document.documentElement.classList.toggle("theme-dark", dark);
  $('meta[name="theme-color"]').content = dark ? "#111a14" : "#f1f2ef";
}

function setTheme(theme, persist = true) {
  if (!["light", "dark", "system"].includes(theme)) return;
  document.documentElement.dataset.theme = theme;
  $("#theme-select").value = theme;
  updateThemeColor();
  if (!persist) return;
  try {
    localStorage.setItem("agrowise-theme", theme);
  } catch {
    showNotice(t("themeStorageError"));
  }
}

function setupSettings() {
  const dialog = $("#settings-dialog");
  setTheme(document.documentElement.dataset.theme || "system", false);
  $$("[data-open-settings]").forEach((button) => {
    button.addEventListener("click", () => {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  });
  $("#theme-select").addEventListener("change", (event) => setTheme(event.target.value));
  $("#app-notice-dismiss").addEventListener("click", hideNotice);
  $("#back-to-top").addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotionPreference.matches ? "auto" : "smooth",
    });
  });
  window.addEventListener("scroll", () => {
    $("#back-to-top").hidden = window.scrollY < 480;
  }, { passive: true });

  const installButton = $("#install-app");
  const isInstalled = window.matchMedia("(display-mode: standalone)").matches ||
    navigator.standalone === true;
  if (!isInstalled) {
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      installButton.hidden = false;
    });
  }
  installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    try {
      const promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice.outcome === "accepted") installButton.hidden = true;
    } catch (error) {
      console.warn("Could not open the browser install prompt.", error);
      showNotice(t("installPromptError"));
    }
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installButton.hidden = true;
    showNotice(t("installedNotice"));
  });
  window.addEventListener("offline", () => showNotice(t("offlineNotice")));
  window.addEventListener("online", () => showNotice(t("onlineNotice")));

  const updateSystemTheme = () => {
    if (document.documentElement.dataset.theme === "system") updateThemeColor();
  };
  if (typeof systemThemePreference.addEventListener === "function") {
    systemThemePreference.addEventListener("change", updateSystemTheme);
  } else {
    systemThemePreference.addListener(updateSystemTheme);
  }
}

function setupServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const scope = new URL("./", document.baseURI).pathname;
  navigator.serviceWorker.register(
    new URL("./service-worker.js", document.baseURI).href,
    { scope },
  ).then((registration) => {
    const showUpdate = () => {
      if (!registration.waiting || !navigator.serviceWorker.controller) return;
      waitingServiceWorker = registration.waiting;
      showNotice(t("updateNotice"), t("updateButton"), () => {
        serviceWorkerReloading = true;
        waitingServiceWorker.postMessage("SKIP_WAITING");
      });
    };
    showUpdate();
    registration.addEventListener("updatefound", () => {
      const installing = registration.installing;
      if (!installing) return;
      installing.addEventListener("statechange", () => {
        if (installing.state === "installed") showUpdate();
      });
    });
  }).catch((error) => {
    console.warn("Service worker registration failed.", error);
  });
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (serviceWorkerReloading) window.location.reload();
  });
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
  renderSoilAnalysis(null);
}

function cancelPredictionRequest() {
  if (!predictionRequestController) return;
  predictionRequestId += 1;
  predictionRequestController.abort();
  predictionRequestController = null;
  const button = $("#submit-button");
  button.disabled = false;
  $("span:first-child", button).textContent = t("submitButton");
}

function normalizeNumericString(rawValue) {
  const normalized = String(rawValue ?? "")
    .trim()
    .replace(/[০-৯]/g, (digit) => String("০১২৩৪৫৬৭৮৯".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/,/g, ".");
  if (!normalized) return null;
  if (!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)) return Number.NaN;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : Number.NaN;
}

function validateForm() {
  let valid = true;
  const values = {};
  $$(".field", $("#recommendation-form")).forEach((field) => {
    const input = $("input", field);
    const value = normalizeNumericString(input.value);
    const error = $(".field-error", field);
    let message = "";
    if (!input.value.trim()) {
      message = t("fieldRequired");
    } else if (!Number.isFinite(value)) {
      message = t("fieldNumber");
    } else if (
      (input.name === "temperature" && (value < -30 || value > 60)) ||
      (input.name === "humidity" && (value < 0 || value > 100)) ||
      (input.name === "ph" && (value < 0 || value > 14)) ||
      (["N", "P", "K", "rainfall"].includes(input.name) && value < 0)
    ) {
      message = t("fieldRange");
    }
    field.classList.toggle("invalid", Boolean(message));
    error.textContent = message;
    if (message) {
      valid = false;
    } else {
      values[input.name] = value;
    }
  });
  return valid ? values : null;
}

function showPrediction(body) {
  lastPrediction = body;
  updateDashboardReadouts(body.inputs || null);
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
    const photo = $("#result-crop-photo");
    $("#result-crop-visual").hidden = false;
    photo.hidden = false;
    $("#result-photo-fallback").hidden = true;
    photo.alt = `${language === "bn" ? crop.bn : crop.en} crop`;
    photo.src = `./assets/crops/${crop.image}`;
    photo.onerror = () => {
      photo.hidden = true;
      photo.removeAttribute("src");
      $("#result-photo-fallback").hidden = false;
      $("#result-photo-fallback").textContent = `🌱 ${t("imageUnavailable")}`;
    };
    $("#result-crop-description").textContent =
      cropDescriptions[crop.slug]?.[language] || t("noDescription");
  } else {
    $("#result-crop-visual").hidden = true;
    $("#result-crop-photo").hidden = true;
    $("#result-crop-photo").removeAttribute("src");
    $("#result-photo-fallback").hidden = true;
    $("#result-crop-description").textContent = t("noDescription");
  }
  renderInputSummary(body.inputs || {});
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
  renderSoilAnalysis(body.inputs || null);
}

function updateDashboardReadouts(values = null) {
  const locale = language === "bn" ? "bn-BD" : "en-US";
  let providedCount = 0;
  featureNames.forEach((feature) => {
    const input = $(`input[name="${feature}"]`);
    const rawValue = values
      ? values[feature]
      : normalizeNumericString(input?.value);
    const value = rawValue === null || rawValue === undefined || rawValue === ""
      ? Number.NaN
      : Number(rawValue);
    const output = $(`[data-dashboard-value="${feature}"]`);
    if (Number.isFinite(value)) {
      providedCount += 1;
      output.textContent = value.toLocaleString(locale, { maximumFractionDigits: 2 });
    } else {
      output.textContent = "—";
    }
  });
  const note = $("#dashboard-input-note");
  const chart = $("#dashboard-meter-chart");
  if (note) {
    note.textContent = providedCount
      ? t("dashboardInputNote").replace("{count}", providedCount.toLocaleString(locale))
      : t("dashboardInputEmpty");
  }
  if (chart) {
    chart.setAttribute("aria-valuenow", String(providedCount));
    chart.setAttribute("aria-valuetext", note.textContent);
  }
  featureNames.forEach((feature) => {
    const meter = $(`[data-dashboard-meter="${feature}"]`);
    const input = $(`input[name="${feature}"]`);
    meter?.classList.toggle("is-filled", Number.isFinite(
      values ? Number(values[feature]) : normalizeNumericString(input?.value),
    ));
  });
}

function renderInputSummary(values) {
  const labels = {
    N: t("nitrogen"),
    P: t("phosphorus"),
    K: t("potassium"),
    temperature: t("temperature"),
    humidity: t("humidity"),
    ph: t("soilPh"),
    rainfall: t("rainfall"),
  };
  const units = { N: "N", P: "P", K: "K", temperature: "°C", humidity: "%", ph: "pH", rainfall: "mm" };
  $("#result-input-summary").innerHTML = `
    <b>${t("inputSummary")}</b>
    <div>${featureNames.map((feature) => `
      <span>${labels[feature]} <strong>${Number(values[feature]).toLocaleString(language === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: 2 })} ${units[feature]}</strong></span>
    `).join("")}</div>`;
}

function renderSoilAnalysis(values) {
  const grid = $("#soil-metric-grid");
  if (!grid) return;
  const note = $("#soil-data-note");
  if (!values) {
    grid.innerHTML = "";
    note.textContent = t("soilEmpty");
    return;
  }
  note.textContent = t("soilValue");
  const labels = {
    N: t("nitrogen"),
    P: t("phosphorus"),
    K: t("potassium"),
    temperature: t("temperature"),
    humidity: t("humidity"),
    ph: t("soilPh"),
    rainfall: t("rainfall"),
  };
  const units = { N: "N", P: "P", K: "K", temperature: "°C", humidity: "%", ph: "pH", rainfall: "mm" };
  grid.innerHTML = featureNames.map((feature) => {
    const value = Number(values[feature]);
    const range = modelInfo?.feature_ranges?.[feature];
    const min = range ? Number(range.min) : 0;
    const max = range ? Number(range.max) : Math.max(value, 1);
    const span = Math.max(max - min, 1);
    const position = Math.max(0, Math.min(100, ((value - min) / span) * 100));
    const outside = Boolean(range && (value < min || value > max));
    const formattedValue = value.toLocaleString(language === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: 2 });
    const rangeLabel = range
      ? `${min.toLocaleString(language === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: 1 })}–${max.toLocaleString(language === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: 1 })} ${units[feature]}`
      : t("checkingStatus");
    return `<article class="soil-metric">
      <div class="soil-metric-heading"><span>${labels[feature]}</span>${outside ? `<small>${t("outsideRange")}</small>` : ""}</div>
      <strong>${formattedValue}<small>${units[feature]}</small></strong>
      <div class="soil-range-track" role="img" aria-label="${labels[feature]}: ${formattedValue} ${units[feature]}; ${t("soilTrainingRange")} ${rangeLabel}">
        <span class="${outside ? "outside" : ""}" style="left:${position}%"></span>
      </div>
      <small class="soil-range-label">${t("soilTrainingRange")}: ${rangeLabel}</small>
    </article>`;
  }).join("");
}

async function submitRecommendation(event) {
  event.preventDefault();
  setFormMessage("");
  const values = validateForm();
  if (!values) return;
  if (!API_BASE) {
    setFormMessage(t("apiNotConfigured"));
    return;
  }

  const button = $("#submit-button");
  cancelPredictionRequest();
  const requestId = ++predictionRequestId;
  const controller = new AbortController();
  predictionRequestController = controller;
  const cacheKey = JSON.stringify(Object.keys(values).sort().map((name) => [name, values[name]]));
  const cachedBody = predictionResponseCache.get(cacheKey);
  if (cachedBody) {
    showPrediction(cachedBody);
    if (cachedBody.warnings?.length) {
      setFormMessage(t("warningOutside") + cachedBody.warnings.map((warning) => warning.feature).join(", "));
    }
    predictionRequestController = null;
    return;
  }
  button.disabled = true;
  $("span:first-child", button).textContent = t("calculating");
  let responseStatus = 0;
  try {
    const response = await fetchWithTimeout(`${API_BASE}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      signal: controller.signal,
      body: JSON.stringify(values),
    }, 15000);
    responseStatus = response.status;
    if (requestId !== predictionRequestId) return;
    if (response.status === 404) {
      throw new Error(t("apiMissingMessage"));
    }
    let body;
    try {
      body = await response.json();
    } catch {
      throw new Error(response.status === 404 ? t("apiMissingMessage") : t("unavailableMessage"));
    }
    if (requestId !== predictionRequestId) return;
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
    predictionResponseCache.delete(cacheKey);
    predictionResponseCache.set(cacheKey, body);
    if (predictionResponseCache.size > 30) {
      predictionResponseCache.delete(predictionResponseCache.keys().next().value);
    }
    showPrediction(body);
    if (body.warnings?.length) {
      setFormMessage(t("warningOutside") + body.warnings.map((warning) => warning.feature).join(", "));
    }
  } catch (error) {
    if (requestId !== predictionRequestId) return;
    const unavailable = error.name === "AbortError" || error instanceof TypeError;
    const message = responseStatus === 429
      ? t("rateLimitedMessage")
      : unavailable
        ? t("unavailableMessage")
        : error.message || t("submitError");
    setFormMessage(message);
  } finally {
    if (requestId === predictionRequestId) {
      predictionRequestController = null;
      button.disabled = false;
      $("span:first-child", button).textContent = t("submitButton");
    }
  }
}

function setActiveSidebarLink(activeLink) {
  $$(".sidebar-link[href]").forEach((link) => {
    const active = link === activeLink;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  const activeHref = activeLink?.getAttribute("href");
  $$(".bottom-nav a").forEach((link) => {
    const active = link.getAttribute("href") === activeHref;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function setupInteractions() {
  setupHeroCarousel();
  if ("IntersectionObserver" in window) {
    cropImageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const image = entry.target;
        image.src = image.dataset.src;
        image.removeAttribute("data-src");
        observer.unobserve(image);
      });
    }, { rootMargin: "400px 0px" });
  }
  setupAssistant();
  setupSettings();
  setupServiceWorker();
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
    loadExampleProfile(event.target.value);
  });
  $("#load-example").addEventListener("click", () => {
    loadExampleProfile($("#example-select").value || "rice");
    setFormMessage(t("exampleLoaded"));
  });
  $("#reset-form").addEventListener("click", () => {
    cancelPredictionRequest();
    $("#recommendation-form").reset();
    $$(".field", $("#recommendation-form")).forEach((field) => {
      field.classList.remove("invalid");
      $(".field-error", field).textContent = "";
    });
    clearPrediction();
    updateDashboardReadouts();
    setFormMessage("");
  });
  $$(".sidebar-link[href]").forEach((link) => {
    link.addEventListener("click", () => {
      setActiveSidebarLink(link);
      $("#app-sidebar").classList.remove("sidebar-open");
      $("#app-sidebar").setAttribute("aria-hidden", String(window.matchMedia("(max-width: 800px)").matches));
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", t("menuOpen"));
      $("#mobile-nav").hidden = true;
    });
  });
  const sidebar = $("#app-sidebar");
  const syncSidebarAccessibility = () => {
    const mobile = window.matchMedia("(max-width: 800px)").matches;
    sidebar.setAttribute("aria-hidden", String(mobile && !sidebar.classList.contains("sidebar-open")));
  };
  syncSidebarAccessibility();
  window.addEventListener("resize", syncSidebarAccessibility);
  const menuToggle = $(".menu-toggle");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
    $("#mobile-nav").hidden = !open;
    $("#app-sidebar").classList.toggle("sidebar-open", open);
    $("#app-sidebar").setAttribute("aria-hidden", String(!open && window.matchMedia("(max-width: 800px)").matches));
  });
  const sidebarToggle = $(".sidebar-toggle");
  sidebarToggle.addEventListener("click", () => {
    sidebarCollapsed = !sidebarCollapsed;
    $("#app-shell").classList.toggle("sidebar-collapsed", sidebarCollapsed);
    updateSidebarToggle();
  });
  $$("#mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      $("#mobile-nav").hidden = true;
      $("#app-sidebar").classList.remove("sidebar-open");
      $("#app-sidebar").setAttribute("aria-hidden", String(window.matchMedia("(max-width: 800px)").matches));
    });
  });
  $$(".bottom-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      $("#app-sidebar").classList.remove("sidebar-open");
      $("#app-sidebar").setAttribute("aria-hidden", String(window.matchMedia("(max-width: 800px)").matches));
      menuToggle.setAttribute("aria-expanded", "false");
      $("#mobile-nav").hidden = true;
    });
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
      if (!visible) return;
      const current = $(`.sidebar-link[href="#${visible.target.id}"]`);
      if (current) setActiveSidebarLink(current);
    }, { rootMargin: "-25% 0px -65% 0px", threshold: [0, 0.25, 0.5] });
    ["home", "recommend", "soil-analysis", "crops", "insights", "how-it-works", "about"]
      .forEach((id) => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      });
  }
}

function loadExampleProfile(profileName) {
  const profile = exampleProfiles[profileName];
  if (!profile) return;
  Object.entries(profile).forEach(([name, value]) => {
    const input = $(`input[name="${name}"]`);
    input.value = value;
    input.closest(".field").classList.remove("invalid");
    $(".field-error", input.closest(".field")).textContent = "";
  });
  updateDashboardReadouts();
  clearPrediction();
  setFormMessage("");
}

$$(".field input").forEach((input) => {
  input.addEventListener("input", () => {
    cancelPredictionRequest();
    input.closest(".field").classList.remove("invalid");
    $(".field-error", input.closest(".field")).textContent = "";
    updateDashboardReadouts();
    clearPrediction();
  });
});

$("#year").textContent = new Date().getFullYear();
setupInteractions();
renderCrops();
setLanguage(language);
checkHealth();
loadProjectData();
