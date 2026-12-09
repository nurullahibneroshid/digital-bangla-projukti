// Extra features for Digital Bangla Projukti, adapted from the Tahnur Nuraiz
// site's engagement features. Everything here is built ONLY from the 10
// verified 9 Dec 2026 posts in lib/data.js — no invented tools, prices or
// facts. Where there is nothing real yet, the page says so honestly.

// Quiz game (Ranna Khela equivalent) — every answer is in the verified posts.
export const QUIZ = [
  {
    qBn: 'ন্যানো ব্যানানা ৩ দিয়ে কী করা যায়?',
    qEn: 'What can Nano Banana 3 do?',
    optionsBn: ['ছবি বানানো ও সাজানো', 'শুধু গান বানানো', 'শুধু টাকা পাঠানো', 'শুধু ফোন চার্জ করা'],
    optionsEn: ['Create and edit photos', 'Only make songs', 'Only send money', 'Only charge phones'],
    answer: 0,
    explainBn: 'জেমিনি অ্যাপে ছবি বানানো ও পুরোনো ছবি সাজানো যায় — একটা জিনিস বদলে বাকিটা ঠিক থাকে।',
    explainEn: 'In the Gemini app you can create photos and edit old ones — change one thing and the rest stays the same.',
  },
  {
    qBn: 'মিউজ এম্বার ১.১ কতদিন পর্যন্ত ফ্রি?',
    qEn: 'Until when is Muse Ember 1.1 free?',
    optionsBn: ['১৫ ডিসেম্বর পর্যন্ত', 'সবসময় ফ্রি', 'শুধু ১ দিন', 'কখনোই ফ্রি নয়'],
    optionsEn: ['Until 15 December', 'Always free', 'Only 1 day', 'Never free'],
    answer: 0,
    explainBn: '১৫ ডিসেম্বর রাত ১১:৫৯ (পিটি) পর্যন্ত ফ্রি; তারপর প্রতি ১০ লাখ টোকেনে ইনপুট $০.০৭, আউটপুট $০.৩৫।',
    explainEn: 'Free through 15 December 11:59pm PT; then $0.07 input and $0.35 output per 1M tokens.',
  },
  {
    qBn: 'হ্যাপিওয়ান একবারে কত সেকেন্ডের ভিডিও বানাতে পারে?',
    qEn: 'How long a video can HappyWan make in one clip?',
    optionsBn: ['৪৫ সেকেন্ড', '৫ সেকেন্ড', '৫ মিনিট', '১ ঘণ্টা'],
    optionsEn: ['45 seconds', '5 seconds', '5 minutes', '1 hour'],
    answer: 0,
    explainBn: 'এক ক্লিপে ৪৫ সেকেন্ডের ভিডিও, সংলাপ আর শব্দসহ — তবে এটি পেইড।',
    explainEn: 'A 45-second video in one clip, with dialogue and sound — but it is paid.',
  },
  {
    qBn: 'কোহিয়ার ট্রান্সক্রাইব ২ কয়টি ভাষায় কাজ করে?',
    qEn: 'How many languages does Cohere Transcribe 2 support?',
    optionsBn: ['১৪টি', '২টি', '৫০টি', '১টি'],
    optionsEn: ['14', '2', '50', '1'],
    answer: 0,
    explainBn: '১৪টি ভাষায় কাজ করে, শব্দের সময়চিহ্ন দেয় — ফ্রি ওপেন মডেল।',
    explainEn: 'Works in 14 languages and gives word timestamps — a free open model.',
  },
  {
    qBn: 'গ্রক ইউনিভার্সিটিতে কয়টি রিসোর্স আছে?',
    qEn: 'How many resources does Grok University have?',
    optionsBn: ['২১টি', '৫টি', '১০০টি', '১টি'],
    optionsEn: ['21', '5', '100', '1'],
    answer: 0,
    explainBn: '২১টি রিসোর্স: ৬টি কোর্স, ১২টি ওয়েবিনার আর ৩টি লেখা — সম্পূর্ণ ফ্রি।',
    explainEn: '21 resources: 6 courses, 12 webinars and 3 articles — completely free.',
  },
  {
    qBn: 'রুবেন হাসিদের গাইড কী বলে?',
    qEn: 'What does Ruben Hassid’s guide say?',
    optionsBn: ['পুরো লক্ষ্যটা বলুন', 'কিছুই বলবেন না', 'শুধু হ্যাঁ বলুন', 'প্রতিদিন নতুন অ্যাকাউন্ট খুলুন'],
    optionsEn: ['State the whole goal', 'Say nothing', 'Just say yes', 'Open a new account every day'],
    answer: 0,
    explainBn: 'ছোট ছোট নির্দেশ না দিয়ে পুরো লক্ষ্যটা বলুন — তাতে কাজ ভালো হয়।',
    explainEn: 'Do not give tiny instructions — state the whole goal, and the work comes out better.',
  },
  {
    qBn: 'ডোরড্যাশের তথ্য ফাঁসে প্রায় কত ইমেইল ফাঁস হয়েছে?',
    qEn: 'About how many emails were exposed in the DoorDash breach?',
    optionsBn: ['২৭ কোটি ৩৯ লাখ', '১ হাজার', '১ লাখ', '১ কোটি'],
    optionsEn: ['273.9 million', '1 thousand', '100 thousand', '10 million'],
    answer: 0,
    explainBn: 'প্রায় ২৭ কোটি ৩৯ লাখ ইমেইল। Have I Been Pwned-এ ফ্রিতে যাচাই করুন।',
    explainEn: 'About 273.9 million emails. Check free on Have I Been Pwned.',
  },
  {
    qBn: 'ব্লু অরিজিন কত বিনিয়োগ তুলেছে?',
    qEn: 'How much did Blue Origin raise?',
    optionsBn: ['১০ বিলিয়ন ডলারের বেশি', '১০ হাজার ডলার', '১ লাখ ডলার', 'কিছুই না'],
    optionsEn: ['More than $10 billion', '10 thousand dollars', '100 thousand dollars', 'Nothing'],
    answer: 0,
    explainBn: '১০ বিলিয়ন ডলারের বেশি, মূল্যায়ন ১৪০ বিলিয়ন ডলারের বেশি — এনভিডিয়া ও ওপেনএআইও যোগ দিয়েছে।',
    explainEn: 'More than $10 billion, valued at over $140 billion — Nvidia and OpenAI joined too.',
  },
];

// Tool bundles (ComboBuilder equivalent) — only verified tools, no prices
// invented. A bundle is a set of tools for one job, not a product for sale.
export const BUNDLES = [
  {
    slug: 'chobi-video-bundle',
    titleBn: 'ছবি + ভিডিও বানানোর সেট',
    titleEn: 'Photo + video making set',
    toolSlugs: ['nano-banana-3', 'happywun'],
    useBn: 'পোস্টার, লোগো আর রিলসের গল্প একসঙ্গে বানাতে চাইলে এই দুটি টুল একসঙ্গে ব্যবহার করুন। ছবি ফ্রি, ভিডিও পেইড।',
    useEn: 'Use these two together for posters, logos and Reels stories. Photos are free, video is paid.',
  },
  {
    slug: 'shikha-bundle',
    titleBn: 'শেখার সেট — ফ্রি',
    titleEn: 'Learning set — free',
    toolSlugs: ['grok-university', 'cohere-transcribe-2'],
    useBn: 'এজেন্টকে কাজ বুঝিয়ে দেওয়া শিখুন ফ্রি কোর্সে, আর ক্লাসের অডিও লিখিত রূপে নিন ফ্রি মডেলে।',
    useEn: 'Learn to direct agents with free courses, and turn class audio into text with a free model.',
  },
  {
    slug: 'coding-bundle',
    titleBn: 'কোডিং সেট',
    titleEn: 'Coding set',
    toolSlugs: ['muse-ember-1-1', 'nvidia-nemotron', 'claude-code'],
    useBn: 'ছোট কাজে মিউজ এম্বার, গবেষণায় নেমোট্রন, আর পুরো লক্ষ্য বলে কোড লেখাতে ক্লড কোড — দাম যাচাই করে নিন।',
    useEn: 'Muse Ember for small jobs, Nemotron for research, Claude Code for whole-goal coding — check prices first.',
  },
];

// Learning plans (meal-plan equivalent) — 7-day plans built from verified,
// mostly free, material. No invented courses.
export const PLANS = [
  {
    slug: 'prothom-7-din',
    titleBn: 'প্রথম ৭ দিন — ফ্রি শেখা',
    titleEn: 'First 7 days — free learning',
    daysBn: [
      'দিন ১: গ্রক ইউনিভার্সিটির প্রথম কোর্সটি দেখুন।',
      'দিন ২: ন্যানো ব্যানানা ৩ দিয়ে নিজের একটি ছবি সাজান।',
      'দিন ৩: রুবেন হাসিদের গাইড পড়ে পুরো লক্ষ্য বলে একটি প্রম্পট লিখুন।',
      'দিন ৪: কোহিয়ার ট্রান্সক্রাইব ২ দিয়ে একটি অডিও লিখিত রূপে নিন।',
      'দিন ৫: হ্যাভ আই বিন পোউন্ডে নিজের ইমেইল যাচাই করুন।',
      'দিন ৬: এই সাইটের কুইজটি খেলুন — ৮টি প্রশ্ন।',
      'দিন ৭: যা শিখলেন, ফেসবুক পেজে কমেন্টে লিখুন।',
    ],
    daysEn: [
      'Day 1: watch the first Grok University course.',
      'Day 2: edit one of your photos with Nano Banana 3.',
      'Day 3: read Ruben Hassid’s guide and write a whole-goal prompt.',
      'Day 4: turn an audio file into text with Cohere Transcribe 2.',
      'Day 5: check your email on Have I Been Pwned.',
      'Day 6: play this site’s quiz — 8 questions.',
      'Day 7: write in a comment on the Facebook Page what you learned.',
    ],
  },
  {
    slug: 'video-7-din',
    titleBn: '৭ দিনে ভিডিও বানানো',
    titleEn: 'Making video in 7 days',
    daysBn: [
      'দিন ১: ৪৫ সেকেন্ডের একটি গল্প লিখুন — কে, কোথায়, কী বলবে।',
      'দিন ২: সংলাপ বাংলায় লিখুন।',
      'দিন ৩: ন্যানো ব্যানানা ৩ দিয়ে ভিডিওর থাম্বনেইল ছবি বানান (ফ্রি)।',
      'দিন ৪: হ্যাপিওয়ানের দাম দেখুন — ৪৮০p থেকে শুরু করুন।',
      'দিন ৫: প্রথম ভিডিওটি বানান।',
      'দিন ৬: শব্দ আর সংলাপ মিলেছে কি না দেখে নিন।',
      'দিন ৭: রিলসে পোস্ট করুন, ফেসবুক পেজে জানান।',
    ],
    daysEn: [
      'Day 1: write a 45-second story — who, where, what they say.',
      'Day 2: write the dialogue in Bangla.',
      'Day 3: make the thumbnail photo with Nano Banana 3 (free).',
      'Day 4: check HappyWan’s price — start at 480p.',
      'Day 5: make the first video.',
      'Day 6: check the sound and dialogue match.',
      'Day 7: post it as a Reel and tell the Facebook Page.',
    ],
  },
];

// Fact cards (FactCards equivalent) — facts only from the verified posts.
export const FACTS = [
  { bn: 'ন্যানো ব্যানানা ৩ ছবির একটা জিনিস বদলে বাকিটা ঠিক রাখে।', en: 'Nano Banana 3 changes one thing in a photo and keeps the rest.' },
  { bn: 'হ্যাপিওয়ান এক ক্লিপে ৪৫ সেকেন্ডের ভিডিও বানায়।', en: 'HappyWan makes a 45-second video in one clip.' },
  { bn: 'কোহিয়ার ট্রান্সক্রাইব ২ — ১৪টি ভাষায় অডিও থেকে লেখা।', en: 'Cohere Transcribe 2 — audio to text in 14 languages.' },
  { bn: 'গ্রক ইউনিভার্সিটি সম্পূর্ণ ফ্রি — ২১টি রিসোর্স।', en: 'Grok University is completely free — 21 resources.' },
  { bn: 'মিউজ এম্বার ১.১ — ১৫ ডিসেম্বর পর্যন্ত ফ্রি।', en: 'Muse Ember 1.1 — free until 15 December.' },
];

// Points (loyalty equivalent) — points are only on this device, for learning.
// No real shop items exist yet; the points page says so honestly.
export const POINT_RULES = [
  { actionBn: 'কুইজে সঠিক উত্তর', actionEn: 'Correct quiz answer', points: 10 },
  { actionBn: 'একটি পোস্ট পড়া শেষ', actionEn: 'Finish reading a post', points: 5 },
  { actionBn: 'একটি টুল দেখা', actionEn: 'Open a tool', points: 5 },
  { actionBn: '৭ দিনের পরিকল্পনা শেষ', actionEn: 'Finish a 7-day plan', points: 50 },
];
