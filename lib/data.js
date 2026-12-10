// Digital Bangla Projukti — seed data.
// ONLY the 10 items that passed the 5-check verification on 9 Dec 2026
// (report: ~/workspace/research_notes/todays-11-ai-posts-verify-20261209-0157/report.md).
// Nothing here is invented: prices, dates and links come from that report.
// World Labs Atlas FAILED verification — it is deliberately NOT included.
// Every post is trilingual, in the page's fixed order:
//   1) solid Bangla, 2) English, 3) Banglish.
// Verification: every post has `verified: true` (passed all 5 checks) or
// `verified: false` (failed at least one check — website ONLY, never on
// Facebook). Unverified posts also carry `verifyNote` — a short reason
// (which check failed) shown next to the "Unverified" badge.

export const SITE = {
  name: 'Digital Bangla Projukti',
  nameBn: 'ডিজিটাল বাংলা প্রযুক্তি',
  taglineBn: 'প্রযুক্তি শিখি সহজ বাংলায়, প্রতিদিন নতুন টুল, প্রম্পট আর ভিডিও বানানো।',
  tagline: 'Projukti shikhi shohoj Bangla te, protidin notun tool, prompt ar video banano.',
  url: 'https://digitalbanglaprojukti.vercel.app',
  facebook: 'https://www.facebook.com/profile.php?id=61597072573703',
  facebookPageId: '61597072573703',
};

export const POSTS = [
  {
    slug: 'nano-banana-3',
    verified: true,
    date: '2026-12-08',
    category: 'Chobi',
    source: 'Google',
    url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/',
    priceBn: 'জেমিনি অ্যাপে বিনামূল্যে (১৮+), সীমা থাকতে পারে; এপিআই পেইড।',
    priceEn: 'Free in the Gemini app (18+), limits may apply; API is paid.',
    titleBn: 'গুগলের ন্যানো ব্যানানা ৩ — ছবির একটা জিনিস বদলে বাকিটা ঠিক রাখুন',
    titleEn: "Google's Nano Banana 3 — change one thing in a photo, keep the rest",
    titleBl: 'Nano Banana 3 — chobir ekta jinish bodle baki ta thik rakha jay',
    bodyBn:
      'গুগলের নতুন ন্যানো ব্যানানা ৩ এসেছে! জেমিনি অ্যাপে এখন বিনামূল্যে ছবি বানানো ও পুরোনো ছবি সাজানো যায়। ছবির একটা জিনিস বদলে দিলেও বাকিটা ঠিক থাকে, আর ছবিকে স্তরে ভাগ করে সাজানো যায়। পোস্টার, লোগো আর দোকানের ছবির কাজে এটি খুব কাজে লাগবে।',
    bodyEn:
      "Google's Nano Banana 3 is here. In the Gemini app you can create photos and edit old ones for free — change one object at a time while the rest of the picture stays the same, and split a picture into layers. Useful for posters, logos and shop photos.",
    bodyBl:
      'Ekhon Gemini app e free te chobi banano jay, ar purono chobi edit kora jay — ekta jinish bodle baki ta thik thake. Poster, logo ar dokaner chobir kaje lagbe.',
    angleBn: 'ফ্রিতে ছবির একটা জিনিস বদলে বাকিটা ঠিক রাখুন — পোস্টার, লোগো আর দোকানের ছবির কাজে লাগবে।',
    angleEn: 'Change one thing in a photo for free and keep the rest — useful for posters, logos and shop photos.',
  },
  {
    slug: 'muse-ember-1-1',
    verified: true,
    date: '2026-12-08',
    category: 'Coding',
    source: 'Meta',
    url: 'https://research.meta.ai/blog/muse-ember-1-1',
    priceBn: '১৫ ডিসেম্বর রাত ১১:৫৯ (পিটি) পর্যন্ত ফ্রি; তারপর প্রতি ১০ লাখ টোকেনে ইনপুট $০.০৭, আউটপুট $০.৩৫।',
    priceEn: 'Free through 15 Dec 11:59pm PT; then $0.07 input / $0.35 output per 1M tokens.',
    titleBn: 'মেটার মিউজ এম্বার ১.১ — ছোট কোডিং মডেল, ১৫ ডিসেম্বর পর্যন্ত ফ্রি',
    titleEn: 'Meta Muse Ember 1.1 — a small, cheap coding model, free until 15 Dec',
    titleBl: 'Muse Ember 1.1 — choto coding model, 15 December porjonto free',
    bodyBn:
      'মেটার নতুন ছোট মডেল মিউজ এম্বার ১.১ এসেছে। এটি এজেন্ট আর কোডিংয়ের কাজে আগের সংস্করণের চেয়ে প্রায় অর্ধেক খরচে চলে। ১৫ ডিসেম্বর পর্যন্ত মেটা মডেল এপিআই ও মিউজ কোডে এটি বিনামূল্যে ব্যবহার করা যায়, তারপর প্রতি ১০ লাখ টোকেনে ইনপুট $০.০৭ ও আউটপুট $০.৩৫ লাগবে।',
    bodyEn:
      'Meta has released Muse Ember 1.1, a small agent and coding model that costs about half as much per task as the previous version. It is free on the Meta Model API and Muse Code through 15 December 11:59pm PT, then $0.07 input and $0.35 output per 1M tokens.',
    bodyBl:
      'Meta er notun choto model Muse Ember 1.1 esheche. 15 December porjonto free te coding ar agent er kaj test kore dekha jay, tarpor token hisebe khoroch hobe.',
    angleBn: '১৫ ডিসেম্বর পর্যন্ত ফ্রি — ছোট কোডিং ও এজেন্টের কাজ সস্তায় পরীক্ষা করে দেখুন।',
    angleEn: 'Free until 15 December — test small coding and agent jobs cheaply.',
  },
  {
    slug: 'happywun',
    verified: true,
    date: '2026-12-07',
    category: 'Video',
    source: 'Alibaba',
    url: 'https://www.alibabacloud.com/blog/alibabas-new-video-model-can-generate-up-to-50%25-longer-outputs_603855',
    priceBn: 'পেইড: ৪৮০p $০.০৫/সেকেন্ড, ৭২০p $০.১০/সেকেন্ড, ১০৮০p $০.২০/সেকেন্ড। fal-এ প্রথম ৭ দিন ৫০% ছাড় ও ২টি ফ্রি ৪৮০p ভিডিও।',
    priceEn: 'Paid: $0.05/sec 480p, $0.10 720p, $0.20 1080p. fal: 50% off first 7 days + 2 free 480p videos.',
    titleBn: 'আলিবাবার হ্যাপিওয়ান — এক ক্লিপেই ৪৫ সেকেন্ডের সংলাপসহ ভিডিও',
    titleEn: "Alibaba's HappyWan — a 45-second video with dialogue and sound in one clip",
    titleBl: 'HappyWan — ek clip e 45 second er dialogue ar sound soho video',
    bodyBn:
      'আলিবাবার নতুন ভিডিও মডেল হ্যাপিওয়ান একবারে ৪৫ সেকেন্ডের ভিডিও বানাতে পারে, সংলাপ আর শব্দসহ। নাটক, বিজ্ঞাপন আর রিলসের গল্প এক ক্লিপেই বানানো যায়। তবে এটি ফ্রি নয় — মডেল স্টুডিওতে ৪৮০p $০.০৫, ৭২০p $০.১০ ও ১০৮০p $০.২০ প্রতি সেকেন্ড। fal-এ প্রথম ৭ দিন ৫০% ছাড় ও ২টি ফ্রি ৪৮০p ভিডিও পাওয়া যায়।',
    bodyEn:
      "Alibaba's HappyWan video model makes a 45-second clip with dialogue and sound in one go. A drama, advert or Reels story can be made in a single clip. It is paid: $0.05/sec at 480p, $0.10 at 720p and $0.20 at 1080p on Model Studio; fal offers 50% off the first 7 days plus 2 free 480p videos.",
    bodyBl:
      'HappyWan diye ekbare 45 second er video banano jay, dialogue ar sound soho. Natok, biggapon ar Reels er golpo ek clip e hobe — tobe free na, fal e prothom 7 din 50% char ar 2 ta free 480p video ache.',
    angleBn: '৪৫ সেকেন্ডের একটানা ভিডিও — নাটক, বিজ্ঞাপন আর রিলসের গল্প এক ক্লিপেই বানান, তবে ফ্রি নয়।',
    angleEn: 'A 45-second continuous video — make a drama, advert or Reels story in one clip, but it is not free.',
  },
  {
    slug: 'cohere-transcribe-2',
    verified: true,
    date: '2026-12-07',
    category: 'Lekha',
    source: 'Cohere',
    url: 'https://appdevelopermagazine.com/cohere-releases-transcribe-2/',
    priceBn: 'ফ্রি ওপেন মডেল (অ্যাপাচি ২.০); এপিআইতে ফ্রি সীমিত ট্রায়াল কি।',
    priceEn: 'Free open weights (Apache 2.0); API has a free rate-limited trial key.',
    titleBn: 'কোহিয়ার ট্রান্সক্রাইব ২ — অডিওকে ফ্রিতে লিখিত রূপে নিন',
    titleEn: 'Cohere Transcribe 2 — turn audio into text, free open weights',
    titleBl: 'Cohere Transcribe 2 — audio ke free te likhito rupe nin',
    bodyBn:
      'কোহিয়ার ট্রান্সক্রাইব ২ ও ছোট সংস্করণ ন্যানো এসেছে — ফ্রি ওপেন মডেল, যা ডাউনলোড করে নিজের কম্পিউটারে চালানো যায়। ১৪টি ভাষায় কাজ করে, শব্দের সময়চিহ্ন দেয়। মিটিং, ক্লাস আর ইন্টারভিউয়ের অডিও লিখিত রূপে নিতে এটি কাজে লাগবে।',
    bodyEn:
      'Cohere has released Transcribe 2 and the tiny Nano version — free open-weight speech-to-text models you can download and run yourself. They support 14 languages and give word timestamps. Handy for turning meetings, classes and interviews into text.',
    bodyBl:
      'Cohere Transcribe 2 free te download kore nijer computer e chalano jay — 14 ta bhashay kaj kore, meeting, class ar interview er audio likhito kora jay.',
    angleBn: 'ফ্রি ডাউনলোড করে বাংলাসহ অডিও লিখিত রূপে নিন — মিটিং, ক্লাস আর ইন্টারভিউয়ের কাজে লাগবে।',
    angleEn: 'Download it free and turn audio into text, including Bangla — useful for meetings, classes and interviews.',
  },
  {
    slug: 'nvidia-nemotron',
    verified: true,
    date: '2026-12-08',
    category: 'Coding',
    source: 'NVIDIA',
    url: 'https://blogs.nvidia.com/blog/neurips-open-models-research',
    priceBn: 'ফ্রি ওপেন মডেল ও ডেটা; চালাতে কম্পিউটার শক্তি লাগবে।',
    priceEn: 'Free open weights and data; needs compute to run.',
    titleBn: 'এনভিডিয়ার নেমোট্রন — ফ্রি ওপেন কোডিং মডেল, পুরস্কারজয়ী',
    titleEn: 'NVIDIA Nemotron — free open coding models, a prize winner',
    titleBl: 'NVIDIA Nemotron — free open coding model, puroskar joyee',
    bodyBn:
      'নিউরআইপিএসে এনভিডিয়া তাদের ওপেন মডেল দেখিয়েছে — নেমোট্রন-ক্যাসকেড ১৪বি, যা কোডিংয়ে শিক্ষক মডেলকেও ছাড়িয়েছে বলে জানানো হয়েছে, আর নেমোট্রন-ল্যাবস-সিগমা ৮বি। দুটোই ফ্রি ওপেন মডেল, তবে চালাতে ভালো কম্পিউটার শক্তি লাগবে।',
    bodyEn:
      'At NeurIPS, NVIDIA showed its open models — Nemotron-Cascade 14B, a Best Paper winner that beats its teacher model on coding, and Nemotron-Labs-Sigma 8B. Both are free open weights and data, but need real compute to run.',
    bodyBl:
      'NVIDIA er Nemotron model duita free open — coding shekha ar gobeshonay bebohar kora jay, tobe chalate bhalo computer shokti lagbe.',
    angleBn: 'ফ্রি ওপেন মডেল — কোডিং শেখা ও গবেষণায় ব্যবহার করুন, তবে চালাতে কম্পিউটার শক্তি লাগবে।',
    angleEn: 'Free open models — use them for learning coding and research, but you need computing power to run them.',
  },
  {
    slug: 'grok-university',
    verified: true,
    date: '2026-12-07',
    category: 'Shikha',
    source: 'Superhuman / Grok',
    url: 'https://learn.grok.com/',
    priceBn: 'সম্পূর্ণ ফ্রি, নিজের গতিতে শেখা যায়।',
    priceEn: 'Completely free, self-paced.',
    titleBn: 'গ্রক ইউনিভার্সিটি — এজেন্টকে কাজ বুঝিয়ে দেওয়া শিখুন ফ্রিতে',
    titleEn: 'Grok University — learn to direct agents, free',
    titleBl: 'Grok University — agent ke kaj bujhiye dewa shikhun free te',
    bodyBn:
      'গ্রক ইউনিভার্সিটি খুলেছে — ২১টি রিসোর্স: ৬টি কোর্স, ১২টি ওয়েবিনার আর ৩টি লেখা। সম্পূর্ণ ফ্রি, নিজের গতিতে শেখা যায়। প্রম্পটের বাইরে গিয়ে কীভাবে এজেন্টকে কাজ বুঝিয়ে দিতে হয়, সেটাই এখানে শেখানো হয়। শুধু ইংরেজিতে।',
    bodyEn:
      'Grok University is open at learn.grok.com — 21 resources: 6 courses, 12 webinars and 3 articles. Completely free and self-paced, it teaches how to direct agents to do work, beyond just writing prompts. English only.',
    bodyBl:
      'Grok University te 21 ta resource ache — 6 ta course, 12 ta webinar ar 3 ta lekha, shob free. Prompt er baire giye agent ke kaj bujhiye dewa shikha jay, shudhu English e.',
    angleBn: 'সম্পূর্ণ ফ্রি কোর্স — প্রম্পটের বাইরে গিয়ে এজেন্টকে কাজ বুঝিয়ে দেওয়া শিখুন।',
    angleEn: 'Completely free courses — learn to direct agents beyond just prompts.',
  },
  {
    slug: 'ruben-delusional-prompts',
    verified: true,
    date: '2026-12-08',
    category: 'Prompt',
    source: 'Ruben Hassid',
    url: 'https://ruben.substack.com/p/delusional',
    priceBn: 'গাইড ফ্রি; ক্লড কোডের পেইড প্ল্যান লাগে — টুলটিকে ফ্রি বলা যাবে না।',
    priceEn: 'Guide free to read; Claude Code needs a paid plan — do not call the tool free.',
    titleBn: 'রুবেন হাসিদ — ছোট নির্দেশ নয়, পুরো লক্ষ্যটা বলুন',
    titleEn: 'Ruben Hassid — ask for the whole goal, not tiny steps',
    titleBl: 'Ruben Hassid — choto nirdesh na, puro lokkho ta bolun',
    bodyBn:
      'রুবেন হাসিদের নতুন গাইড বলছে: ছোট ছোট নির্দেশ না দিয়ে পুরো লক্ষ্যটা বলুন — তাতে কাজ ভালো হয়। গাইডে ক্লড কোডের জন্য ৮টি প্রস্তুত প্রম্পট আছে। গাইডটি ফ্রিতে পড়া যায়, তবে ক্লড কোড ব্যবহার করতে পেইড প্ল্যান লাগে।',
    bodyEn:
      "Ruben Hassid's new guide says: don't give tiny step-by-step instructions — state the whole goal, and the work comes out better. It includes 8 ready prompts for Claude Code. The guide is free to read, but Claude Code itself needs a paid plan.",
    bodyBl:
      'Ruben er guide bolche choto choto nirdesh na diye puro lokkho ta bolun — tate kaj bhalo hoy. Guide e Claude Code er jonno 8 ta prompt ache, guide free, kintu Claude Code bebohar korte paid plan lage.',
    angleBn: 'ছোট ছোট নির্দেশ নয়, পুরো লক্ষ্যটা বলুন — অফিস, বিক্রি আর পড়াশোনার কাজে এই ৮ প্রম্পট কাজে লাগবে।',
    angleEn: 'Do not give tiny instructions, state the whole goal — these 8 prompts help with office, sales and study work.',
  },
  {
    slug: 'interoperable-context',
    verified: true,
    date: '2026-12-07',
    category: 'Khobor',
    source: 'The Neuron',
    url: 'https://interoperable-context.org/letter',
    priceBn: 'খবর — ফ্রিতে পড়া যায়, কোনো মূল্য নেই।',
    priceEn: 'News — free to read, no price.',
    titleBn: 'বড় কোম্পানিগুলোর প্রতিশ্রুতি — এক এজেন্টের শেখা অন্য এজেন্টেও চলবে',
    titleEn: 'Big firms promise — what one agent learns will move to another',
    titleBl: 'Boro company gulor protishruti — ek agent er shekha onno agent eo cholbe',
    bodyBn:
      'ওপেনএআই, মাইক্রোসফট, এনভিডিয়া ও নোশন একসঙ্গে চিঠি দিয়ে জানিয়েছে: আপনার সেটআপ এক এজেন্ট থেকে অন্য এজেন্টে চলবে। এটি এখনো শুধু প্রতিশ্রুতি — কোনো সময়সীমা বা তৈরি পণ্য নেই, আর চ্যাট ইতিহাস এর বাইরে। ভবিষ্যতে টুল বদলানো সহজ হবে।',
    bodyEn:
      'OpenAI, Microsoft, Nvidia and Notion have signed a joint letter promising your setup will move between agents. It is a promise only — no deadline, no shipped product, and chat history is excluded. Switching tools should get easier in future.',
    bodyBl:
      'OpenAI, Microsoft, Nvidia ar Notion eksathe chithi diyeche — ek agent e shekhano kaj onno agent eo cholbe. Eta ekhono shudhu protishruti, kono deadline ba toiri product nai.',
    angleBn: 'এক এজেন্টে শেখানো কাজ অন্য এজেন্টেও চলবে — ভবিষ্যতে টুল বদলানো সহজ হবে, এখনই কিছু বদলাচ্ছে না।',
    angleEn: 'What you teach one agent will work in another — switching tools will get easier in future, nothing changes right now.',
  },
  {
    slug: 'blue-origin-round',
    verified: true,
    date: '2026-12-07',
    category: 'Khobor',
    source: 'The Rundown',
    url: 'https://www.therundown.ai/',
    priceBn: 'খবর — ফ্রিতে পড়া যায়, কোনো মূল্য নেই।',
    priceEn: 'News — free to read, no price.',
    titleBn: 'ব্লু অরিজিন — ১০ বিলিয়ন ডলারের বেশি বিনিয়োগ, এনভিডিয়া ও ওপেনএআই সঙ্গে',
    titleEn: 'Blue Origin — a round of over $10bn, with Nvidia and OpenAI joining',
    titleBl: 'Blue Origin — 10 billion dollar er beshi biniyog, Nvidia ar OpenAI songe',
    bodyBn:
      'জেফ বেজোসের ব্লু অরিজিন প্রথমবার বাইরে থেকে ১০ বিলিয়ন ডলারের বেশি বিনিয়োগ তুলেছে — মূল্যায়ন ১৪০ বিলিয়ন ডলারের বেশি। এতে এনভিডিয়া ও ওপেনএআইও যোগ দিয়েছে। মহাকাশে কম্পিউটিংয়ের দৌড় এখন জোরেশোরে শুরু।',
    bodyEn:
      "Jeff Bezos's Blue Origin has raised over $10bn in its first external round, at a valuation above $140bn, with Nvidia and OpenAI joining in. The race for computing in space is now on in earnest.",
    bodyBl:
      'Blue Origin prothombar baire theke 10 billion dollar er beshi biniyog tuleche — mulyayon 140 billion dollar er beshi, Nvidia ar OpenAI o jog diyeche.',
    angleBn: 'মহাকাশে কম্পিউটিংয়ের দৌড় শুরু — বাংলাদেশের তরুণদের জন্য স্পেস-টেকের বড় খবর।',
    angleEn: 'The race for computing in space has begun — big space-tech news for young Bangladeshis.',
  },
  {
    slug: 'doordash-breach-check',
    verified: true,
    date: '2026-12-07',
    category: 'Nirapotta',
    source: 'The Neuron',
    url: 'https://www.neowin.net/news/almost-300-million-email-addresses-were-allegedly-exposed-in-the-doordash-hack/',
    priceBn: 'ফ্রি — Have I Been Pwned-এ নিজের ইমেইল যাচাই করুন।',
    priceEn: 'Free — check your email on Have I Been Pwned.',
    titleBn: 'ডোরড্যাশ তথ্য ফাঁস — আপনার ইমেইল ফাঁস হয়েছে কি না ফ্রিতে যাচাই করুন',
    titleEn: 'DoorDash breach — check free whether your email was exposed',
    titleBl: 'DoorDash tottho fash — apnar email fash hoyeche ki na free te jachai korun',
    bodyBn:
      'ডোরড্যাশের তথ্য ফাঁসে প্রায় ২৭ কোটি ৩৯ লাখ ইমেইল ঠিকানা ফাঁস হয়েছে বলে জানা গেছে। পাসওয়ার্ড ও কার্ডের তথ্য পাওয়া যায়নি বলে কোম্পানি জানিয়েছে। Have I Been Pwned-এ গিয়ে নিজের ইমেইল ফ্রিতে যাচাই করুন, আর ফাঁস হয়ে থাকলে পাসওয়ার্ড বদলে ফেলুন।',
    bodyEn:
      'A DoorDash breach exposed about 273.9 million unique email addresses, according to Have I Been Pwned. DoorDash says passwords and card details were not accessed. Check your email free on Have I Been Pwned, and change your password if it was exposed.',
    bodyBl:
      'DoorDash er tottho fashe pray 27 koti 39 lakh email fash hoyeche. Have I Been Pwned e giye nijer email free te jachai korun, fash hoye thakle password bodle felun.',
    angleBn: 'আপনার ইমেইল ফাঁস হয়েছে কি না ফ্রিতে যাচাই করুন — পাসওয়ার্ড বদলে ফিশিং থেকে সাবধান থাকুন।',
    angleEn: 'Check free whether your email was exposed — change your password and stay safe from phishing.',
  },
];

// Tech news — blog-style, section-wise by category. NO daily cap: cover
// ALL tech news found; the items below are only the starting seed (6 items,
// 10–11 Dec 2026). New items are appended daily; the /news page paginates
// with load-more so the list can grow without limit.
// Same 5-check verification as posts. verified:false items carry the
// Unverified badge and stay website-only. Nothing here is invented:
// every item has a real source link and a real date.
export const NEWS_CATEGORIES = ['Technology', 'Future Tech', 'Computer', 'Phone', 'Graphics', 'Gaming', 'Internet'];

export const NEWS = [
  {
    slug: 'nasa-roman-first-images',
    date: '2026-12-10',
    category: 'Future Tech',
    source: 'NASA',
    url: 'https://science.nasa.gov/mission/roman-space-telescope/first-images/',
    verified: true,
    breaking: true,
    trending: true,
    titleBn: 'নাসার রোমান টেলিস্কোপের প্রথম ছবি — ১০০০ কোটি পিক্সেলের মহাকাশ',
    titleEn: "NASA's Roman telescope first images — a 10-billion-pixel view of space",
    titleBl: 'NASA Roman telescope er prothom chobi — 1000 koti pixel er mohakash',
    bodyBn:
      '৭ ডিসেম্বর ২০২৬ সান ফ্রান্সিসকোতে আমেরিকান জিওফিজিক্যাল ইউনিয়নের সভায় নাসা তাদের ন্যান্সি গ্রেস রোমান টেলিস্কোপের প্রথম ৭টি ছবি দেখিয়েছে। সবচেয়ে বড় ছবিটি — কারিনা নেবুলা — ১০ বিলিয়ন পিক্সেলের। আরও আছে ওরিয়ন নেবুলা, মিল্কি ওয়ের কেন্দ্র (৩০০ মিলিয়ন তারা), ফরনাক্স এ গ্যালাক্সি আর অ্যাবেল ৩১২৮ ক্লাস্টার। টেলিস্কোপটি ৩০ আগস্ট ২০২৬ উৎক্ষেপণ হয়েছে, আর ১ জানুয়ারি ২০২৭ থেকে পূর্ণ বিজ্ঞান-কাজ শুরু করবে।',
    bodyEn:
      'On 7 December 2026 NASA unveiled the first seven images from the Nancy Grace Roman Space Telescope at the American Geophysical Union meeting in San Francisco. The largest image — the Carina Nebula Complex — holds 10 billion pixels. The set also shows the Orion Nebula, the Milky Way core (300 million stars), galaxy Fornax A and the Abell 3128 cluster. Roman launched on 30 August 2026, and full science operations begin on 1 January 2027.',
    bodyBl:
      '7 December 2026 e NASA Roman telescope er prothom 7 ta chobi dekhiyeche. Sobcheye boro chobi Carina Nebula — 10 billion pixel. Aro ache Orion Nebula, Milky Way er kendro, Fornax A ar Abell 3128. Telescope ta 30 August 2026 e launch hoyeche, purno kaj shuru 1 January 2027 theke.',
    whyBn: 'একসঙ্গে বড় আকাশ আর তীক্ষ্ণ ছবি — অন্ধকার শক্তি, অন্ধকার পদার্থ আর নতুন গ্রহ খোঁজার কাজ অনেক দ্রুত হবে।',
    whyEn: 'A wide sky and sharp detail in one shot — the search for dark energy, dark matter and new planets gets much faster.',
  },
  {
    slug: 'google-mit-quantum',
    date: '2026-12-09',
    category: 'Future Tech',
    source: 'Google',
    url: 'https://blog.google/innovation-and-ai/models-and-research/quantum-computing/google-quantum-computer-mit/',
    verified: true,
    breaking: false,
    titleBn: 'গুগলের কোয়ান্টাম কম্পিউটার যাচ্ছে এমআইটিতে — প্রথম বাণিজ্যিক চুক্তি',
    titleEn: "Google's quantum computer is going to MIT — its first commercial deal",
    titleBl: 'Google er quantum computer jacche MIT te — prothom banijjik chukti',
    bodyBn:
      '৯ ডিসেম্বর ২০২৬ গুগল কোয়ান্টাম এআই আর এমআইটি ঘোষণা করেছে — গুগলের প্রথম বাণিজ্যিক অন-প্রেমিসেস কোয়ান্টাম কম্পিউটিং চুক্তি। এমআইটির নতুন কোয়ান্টাম সিস্টেমস ল্যাবরেটরিতে গুগল একটি ডেডিকেটেড কোয়ান্টাম কম্পিউটার বসাবে, চালাবে আর সাপোর্ট দেবে। ইনস্টলেশন শুরু হবে ২০২৭ সালে, ল্যাব খুলবে ২০২৮ সালে। টাকার অঙ্ক জানানো হয়নি।',
    bodyEn:
      "On 9 December 2026 Google Quantum AI and MIT announced Google's first commercial on-premises quantum computing agreement. Google will build, deploy, operate and support a dedicated quantum computer at MIT's new Quantum Systems Laboratory in Cambridge, Massachusetts. Installation begins in 2027 and the lab opens in 2028. Financial terms were not disclosed.",
    bodyBl:
      '9 December 2026 e Google ar MIT janiyeche — Google er prothom banijjik quantum computer MIT te bosbe. Google nijei bosabe, chalabe ar support dibe. Installation 2027 e shuru, lab khulbe 2028 e. Takar onko janano hoyni.',
    whyBn: 'কোয়ান্টাম কম্পিউটার ল্যাব থেকে বেরিয়ে আসল কাজের যন্ত্র হচ্ছে — গবেষণা, ওষুধ আর নতুন উপাদান তৈরিতে গতি বাড়বে।',
    whyEn: 'Quantum computers are moving out of the lab into real scientific instruments — faster research, medicines and new materials.',
  },
  {
    slug: 'nvidia-reflex-2',
    date: '2026-12-10',
    category: 'Graphics',
    source: 'XDA Developers',
    url: 'https://www.xda-developers.com/nvidias-reflex-2-claims-a-74-reduction-in-latency-for-fast-paced-games/',
    verified: true,
    breaking: true,
    titleBn: 'এনভিডিয়া রিফ্লেক্স ২ এলো — গেমে দেরি ৭৪% পর্যন্ত কমবে',
    titleEn: 'NVIDIA Reflex 2 is here — game latency down by up to 74%',
    titleBl: 'NVIDIA Reflex 2 elo — game e deri 74% porjonto kombe',
    bodyBn:
      'প্রায় ২ বছর অপেক্ষার পর ১০ ডিসেম্বর ২০২৬ এনভিডিয়া রিফ্লেক্স ২ লঞ্চ করেছে। নতুন ফ্রেম ওয়ার্প প্রযুক্তি মাউস বা কন্ট্রোলারের শেষ ইনপুট দিয়ে ফ্রেমকে একটু ঘুরিয়ে দেয় — তাই ক্যামেরা ঘোরাতে দেরি কমে। প্রথমে শুধু দ্য ফাইনালস গেমে চলবে, সব জিফোর্স আরটিএক্স জিপিইউতে সাপোর্ট আছে। এনভিডিয়ার নিজের পরীক্ষায় দ্য ফাইনালসে লেটেন্সি ৫০ মিলিসেকেন্ড থেকে ১৩ মিলিসেকেন্ডে নেমেছে।',
    bodyEn:
      "After almost two years of waiting, NVIDIA launched Reflex 2 on 10 December 2026. Its new Frame Warp technology warps the rendered frame using the latest mouse or controller input, so camera movement feels faster. At launch only The Finals supports it, and it works on all GeForce RTX GPUs. In NVIDIA's own test of The Finals, latency fell from 50 ms to 13 ms.",
    bodyBl:
      'Pray 2 bochor por 10 December 2026 e NVIDIA Reflex 2 launch koreche. Notun Frame Warp mouse er shesh input diye frame ke ghuriye dey, tai camera ghorate deri kome. Prothome shudhu The Finals game e cholbe, shob RTX GPU te support ache. NVIDIA er test e latency 50ms theke 13ms e nemeche.',
    whyBn: 'প্রতিযোগিতামূলক গেমে এক মিলিসেকেন্ডও জয়-পরাজয় বদলে দেয় — পুরনো আরটিএক্স কার্ডেও এই সুবিধা মিলছে।',
    whyEn: 'In competitive games a millisecond can decide a match — and even older RTX cards get this upgrade.',
  },
  {
    slug: 'xiaomi-18-launch',
    date: '2026-12-10',
    category: 'Phone',
    source: 'GSMArena',
    url: 'https://www.gsmarena.com/xiaomi_18_goes_official_with_7250_mah_battery_same_chip_and_cameras_as_the_18_pro-news-75858.php',
    verified: true,
    breaking: false,
    titleBn: 'শাওমি ১৮ এলো — দুটি ২০০ মেগাপিক্সেল ক্যামেরা, ৭২৫০ এমএএইচ ব্যাটারি',
    titleEn: 'Xiaomi 18 is here — two 200 MP cameras and a 7,250 mAh battery',
    titleBl: 'Xiaomi 18 elo — duti 200 megapixel camera, 7250 mAh battery',
    bodyBn:
      '১০ ডিসেম্বর ২০২৬ শাওমি ১৮ চীনে লঞ্চ হয়েছে। ৬.৪ ইঞ্চি অ্যামোলেড ডিসপ্লে, স্ন্যাপড্রাগন ৮ এলিট জেন ৬ চিপ, ২০০ মেগাপিক্সেল মেইন ক্যামেরা + ২০০ মেগাপিক্সেল পেরিস্কোপ টেলিফটো + ৫০ মেগাপিক্সেল আল্ট্রাওয়াইড, আর ৭২৫০ এমএএইচ ব্যাটারি (১০০ ওয়াট তারযুক্ত, ৫০ ওয়াট তারহীন চার্জিং)। দাম শুরু ৫,৪৯৯ ইউয়ান (প্রায় ৮২৪ ডলার)। এখনো শুধু চীনে — গ্লোবাল লঞ্চের তারিখ জানানো হয়নি।',
    bodyEn:
      'Xiaomi launched the Xiaomi 18 in China on 10 December 2026. It has a 6.4-inch AMOLED display, Snapdragon 8 Elite Gen 6 chip, a 200 MP main camera plus a 200 MP periscope telephoto and a 50 MP ultrawide, and a 7,250 mAh battery with 100W wired and 50W wireless charging. Price starts at CNY 5,499 (about $824). For now it is China-only — no global launch date yet.',
    bodyBl:
      '10 December 2026 e Xiaomi 18 China te launch hoyeche. 6.4 inch display, Snapdragon 8 Elite Gen 6 chip, 200MP main + 200MP telephoto + 50MP ultrawide camera, 7250mAh battery. Dam shuru 5,499 yuan (pray $824). Ekhono shudhu China te, global date janano hoyni.',
    whyBn: 'প্রো মডেলের ক্যামেরা আর চিপ কম দামে — ছোট ফোন পছন্দ করা মানুষের জন্য বছরের বড় খবর।',
    whyEn: 'Pro-level cameras and chip at a lower price — big news for people who like compact phones.',
  },
  {
    slug: 'windows-11-26h2-auto',
    date: '2026-12-10',
    category: 'Computer',
    source: 'Microsoft',
    url: 'https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26h2',
    verified: true,
    breaking: false,
    titleBn: 'উইন্ডোজ ১১ ২৬এইচ২ এখন নিজে নিজে ইনস্টল হচ্ছে',
    titleEn: 'Windows 11 26H2 now installs itself automatically',
    titleBl: 'Windows 11 26H2 ekhon nije nije install hocche',
    bodyBn:
      'মাইক্রোসফট ১৮ নভেম্বর ২০২৬ থেকে উইন্ডোজ ১১ ভার্সন ২৬এইচ২ নিজে থেকে ইনস্টল করা শুরু করেছে — যাদের পিসিতে ২৪এইচ২ বা ২৫এইচ২ আছে আর আইটি ডিপার্টমেন্ট দিয়ে ম্যানেজ করা হয় না। আপডেটটি ছোট এনেবলমেন্ট প্যাকেজ, তাই ইনস্টল হতে কয়েক মিনিট লাগে। সাপোর্ট চলবে ২০২৮ সালের অক্টোবর পর্যন্ত। চাইলে সেটিংস > উইন্ডোজ আপডেটে গিয়ে নিজেও ইনস্টল করা যায়।',
    bodyEn:
      'Since 18 November 2026 Microsoft has been automatically installing Windows 11 version 26H2 on eligible PCs running 24H2 or 25H2 that are not managed by an IT department. The update is a small enablement package, so it installs in a few minutes. Support runs until October 2028. You can also install it yourself from Settings > Windows Update.',
    bodyBl:
      '18 November 2026 theke Microsoft Windows 11 26H2 nije theke install kora shuru koreche — jader PC te 24H2 ba 25H2 ache ar IT manage kore na. Update ta choto, tai koyek minute e install hoy. Support cholbe 2028 er October porjonto. Settings > Windows Update e giye nijeo install kora jay.',
    whyBn: 'আপডেট না করলে নিরাপত্তা ঝুঁকি বাড়ে — এখন হাত না লাগালেও পিসি নিরাপদ সংস্করণে থাকবে।',
    whyEn: 'Skipping updates raises security risks — now PCs stay on a supported version even without manual action.',
  },
  {
    slug: 'proton-lumo-code',
    date: '2026-12-10',
    category: 'Computer',
    source: 'Proton',
    url: 'https://proton.me/blog/lumo-code-api',
    verified: true,
    breaking: false,
    titleBn: 'প্রোটনের লুমো কোড — গোপনীয়তা রেখে কোড লেখার ওপেন সোর্স টুল',
    titleEn: 'Proton Lumo Code — an open-source coding agent that keeps your code private',
    titleBl: 'Proton Lumo Code — goponiyota rekhe code lekhar open source tool',
    bodyBn:
      '১০ ডিসেম্বর ২০২৬ প্রোটন লুমো কোড লঞ্চ করেছে — টার্মিনালে চলা একটি ওপেন সোর্স কোডিং এজেন্ট। এটি কোড পড়ে, ফাইল বদলে, টেস্ট চালিয়ে পরিবর্তন দেখিয়ে দেয়। আপনার কোড প্রোটনের সুইজারল্যান্ড/ইইউ সার্ভারে যায়, লগ রাখা হয় না, আর ট্রেনিংয়ে ব্যবহার করা হয় না। ম্যাকওএস, উইন্ডোজ আর লিনাক্সে চলে। ইনস্টল ফ্রি, কিন্তু মডেল ব্যবহার করতে এপিআই কী লাগে — নিজের কী বা লোকাল মডেলও চলবে।',
    bodyEn:
      'On 10 December 2026 Proton launched Lumo Code, an open-source coding agent that runs in your terminal. It reads code, edits files, runs tests and shows you every change. Your code goes to Proton servers in Switzerland and the EU, with no logs kept and no training on your requests. It runs on macOS, Windows and Linux. Installing is free, but using a model needs an API key — your own key or a local model also works.',
    bodyBl:
      '10 December 2026 e Proton Lumo Code launch koreche — terminal e chola open source coding agent. Code pore, file bodle, test chaliye poriborton dekhay. Tomar code Switzerland/EU server e jay, log rakha hoy na, training e bebohar hoy na. macOS, Windows, Linux e chole. Install free, kintu API key lage — nijer key ba local model o cholbe.',
    whyBn: 'কোড হলো কোম্পানির গোপন সম্পদ — কার কাছে যাচ্ছে না জেনে কোডিং টুল ব্যবহার করা ঝুঁকির।',
    whyEn: "Code is a company's secret asset — using a coding tool without knowing where your code goes is a risk.",
  },
];

// Tool directory — only tools from the verified posts above. No invented tools.
export const TOOLS = [
  {
    slug: 'nano-banana-3',
    name: 'Nano Banana 3',
    nameBn: 'ন্যানো ব্যানানা ৩',
    category: 'Chobi',
    maker: 'Google',
    priceBn: 'জেমিনি অ্যাপে ফ্রি (১৮+)',
    priceEn: 'Free in Gemini app (18+)',
    url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/',
    descBn: 'ছবি বানানো ও সাজানো — একটা জিনিস বদলে বাকিটা ঠিক থাকে।',
    descEn: 'Create and edit photos, changing one thing at a time.',
    postSlug: 'nano-banana-3',
  },
  {
    slug: 'muse-ember-1-1',
    name: 'Muse Ember 1.1',
    nameBn: 'মিউজ এম্বার ১.১',
    category: 'Coding',
    maker: 'Meta',
    priceBn: '১৫ ডিসেম্বর পর্যন্ত ফ্রি',
    priceEn: 'Free until 15 Dec',
    url: 'https://research.meta.ai/blog/muse-ember-1-1',
    descBn: 'ছোট ও সস্তা কোডিং ও এজেন্ট মডেল।',
    descEn: 'A small, cheap coding and agent model.',
    postSlug: 'muse-ember-1-1',
  },
  {
    slug: 'happywun',
    name: 'HappyWan',
    nameBn: 'হ্যাপিওয়ান',
    category: 'Video',
    maker: 'Alibaba',
    priceBn: 'পেইড, $০.০৫/সেকেন্ড থেকে',
    priceEn: 'Paid, from $0.05/sec',
    url: 'https://www.alibabacloud.com/blog/alibabas-new-video-model-can-generate-up-to-50%25-longer-outputs_603855',
    descBn: 'এক ক্লিপে ৪৫ সেকেন্ডের সংলাপসহ ভিডিও।',
    descEn: '45-second video with dialogue and sound in one clip.',
    postSlug: 'happywun',
  },
  {
    slug: 'cohere-transcribe-2',
    name: 'Cohere Transcribe 2',
    nameBn: 'কোহিয়ার ট্রান্সক্রাইব ২',
    category: 'Lekha',
    maker: 'Cohere',
    priceBn: 'ফ্রি ওপেন মডেল',
    priceEn: 'Free open weights',
    url: 'https://appdevelopermagazine.com/cohere-releases-transcribe-2/',
    descBn: 'অডিওকে লিখিত রূপে নিন — ১৪টি ভাষা।',
    descEn: 'Speech to text in 14 languages.',
    postSlug: 'cohere-transcribe-2',
  },
  {
    slug: 'nvidia-nemotron',
    name: 'Nemotron-Cascade 14B',
    nameBn: 'নেমোট্রন-ক্যাসকেড ১৪বি',
    category: 'Coding',
    maker: 'NVIDIA',
    priceBn: 'ফ্রি ওপেন মডেল',
    priceEn: 'Free open weights',
    url: 'https://blogs.nvidia.com/blog/neurips-open-models-research',
    descBn: 'পুরস্কারজয়ী ওপেন কোডিং মডেল।',
    descEn: 'A prize-winning open coding model.',
    postSlug: 'nvidia-nemotron',
  },
  {
    slug: 'grok-university',
    name: 'Grok University',
    nameBn: 'গ্রক ইউনিভার্সিটি',
    category: 'Shikha',
    maker: 'Grok',
    priceBn: 'সম্পূর্ণ ফ্রি',
    priceEn: 'Completely free',
    url: 'https://learn.grok.com/',
    descBn: 'এজেন্টকে কাজ বুঝিয়ে দেওয়ার ফ্রি কোর্স।',
    descEn: 'Free courses on directing agents.',
    postSlug: 'grok-university',
  },
  {
    slug: 'claude-code',
    name: 'Claude Code',
    nameBn: 'ক্লড কোড',
    category: 'Coding',
    maker: 'Anthropic',
    priceBn: 'পেইড প্ল্যান লাগে',
    priceEn: 'Paid plan needed',
    url: 'https://ruben.substack.com/p/delusional',
    descBn: 'পুরো লক্ষ্য বলে কোড লেখান — গাইড ফ্রি, টুল পেইড।',
    descEn: 'Code by stating the whole goal — guide free, tool paid.',
    postSlug: 'ruben-delusional-prompts',
  },
  {
    slug: 'have-i-been-pwned',
    name: 'Have I Been Pwned',
    nameBn: 'হ্যাভ আই বিন পোউন্ড',
    category: 'Nirapotta',
    maker: 'HIBP',
    priceBn: 'ফ্রি যাচাই',
    priceEn: 'Free check',
    url: 'https://haveibeenpwned.com/',
    descBn: 'আপনার ইমেইল ফাঁস হয়েছে কি না যাচাই করুন।',
    descEn: 'Check whether your email was in a breach.',
    postSlug: 'doordash-breach-check',
  },
];

export const CATEGORIES = ['Sob', 'Chobi', 'Video', 'Lekha', 'Coding', 'Shikha', 'Prompt', 'Khobor', 'Nirapotta'];

// Prompt library — Digital Bangla Projukti's own templates, written for the
// verified tools above. These are our own words, not copied from any source.
export const PROMPTS = [
  {
    slug: 'nano-banana-chobi-edit',
    tool: 'Nano Banana 3',
    titleBn: 'ছবি সাজানোর প্রম্পট',
    titleEn: 'Photo editing prompt',
    promptBn:
      '“এই ছবির পেছনের দৃশ্য বদলে সন্ধ্যার আকাশ বানাও, মানুষটির মুখ আর পোশাক একদম ঠিক রাখো।”',
    promptEn:
      '"Change the background of this photo to an evening sky, and keep the person\'s face and clothes exactly the same."',
    howBn: 'জেমিনি অ্যাপে ছবিটি দিয়ে এই লেখাটি দিন। একবারে একটা জিনিস বদলান — তাতে বাকিটা ঠিক থাকে।',
    howEn: 'Give the photo and this text in the Gemini app. Change one thing at a time.',
  },
  {
    slug: 'happywun-video',
    tool: 'HappyWan',
    titleBn: '৪৫ সেকেন্ডের ভিডিওর প্রম্পট',
    titleEn: '45-second video prompt',
    promptBn:
      '“একটি ছোট দোকানের মালিক সকালে দোকান খুলছেন, বাংলায় বলছেন ‘আসসালামু আলাইকুম, আজ তাজা বিরিয়ানি আছে’ — একটানা ৪৫ সেকেন্ডের ভিডিও।”',
    promptEn:
      '"A small shop owner opens his shop in the morning and says in Bangla, \'Assalamu alaikum, fresh biryani today\' — one continuous 45-second video."',
    howBn: 'সংলাপ, দৃশ্য আর সময় — তিনটাই এক প্রম্পটে লিখুন। মনে রাখবেন: এটি পেইড।',
    howEn: 'Write dialogue, scene and length in one prompt. Remember: this one is paid.',
  },
  {
    slug: 'puro-lokkho',
    tool: 'Claude Code',
    titleBn: 'পুরো লক্ষ্য বলার প্রম্পট',
    titleEn: 'State the whole goal',
    promptBn:
      '“আমার দোকানের জন্য একটি হিসাবের খাতা বানাও — প্রতিদিনের বিক্রি, খরচ আর লাভ দেখাবে, বাংলায় লেখা থাকবে। ছোট ছোট ধাপ নয়, পুরো কাজটাই শেষ করে দাও।”',
    promptEn:
      '"Build me a ledger for my shop — daily sales, costs and profit, written in Bangla. Finish the whole job, not tiny steps."',
    howBn: 'রুবেন হাসিদের পদ্ধতি: ছোট নির্দেশ নয়, শেষ ফলটা কেমন চান সেটা বলুন।',
    howEn: "Ruben Hassid's method: state the end result you want, not tiny steps.",
  },
  {
    slug: 'meeting-likhe-nin',
    tool: 'Cohere Transcribe 2',
    titleBn: 'মিটিং লিখে নেওয়ার কাজ',
    titleEn: 'Turn a meeting into text',
    promptBn:
      'মিটিংয়ের অডিওটি ট্রান্সক্রাইব ২ দিয়ে লিখিত রূপে নিন, তারপর সিদ্ধান্তগুলো আলাদা করে লিখুন।',
    promptEn: 'Transcribe the meeting audio with Transcribe 2, then list the decisions separately.',
    howBn: 'অডিও ফাইলটি দিন, লেখা পেয়ে গেলে গুরুত্বপূর্ণ কথাগুলো আলাদা করুন।',
    howEn: 'Give it the audio file, then pull out the important points from the text.',
  },
  {
    slug: 'agent-shikha-plan',
    tool: 'Grok University',
    titleBn: 'এজেন্ট শেখার পরিকল্পনা',
    titleEn: 'A plan for learning agents',
    promptBn:
      '“আমি প্রতিদিন ৩০ মিনিট করে শিখতে চাই। প্রথম সপ্তাহে এজেন্ট কী, দ্বিতীয় সপ্তাহে এজেন্টকে কাজ বুঝিয়ে দেওয়া — এমন একটি পরিকল্পনা বানাও।”',
    promptEn:
      '"I want to learn 30 minutes a day. Week one: what an agent is. Week two: how to direct an agent. Make me that plan."',
    howBn: 'গ্রক ইউনিভার্সিটির ফ্রি কোর্সগুলো এই ক্রমে করুন — ৬টি কোর্স, নিজের গতিতে।',
    howEn: 'Take Grok University’s free courses in this order — 6 courses, at your own pace.',
  },
];

// Video guides — only the verified video item (HappyWan) plus the free
// Grok University courses. No invented tools or steps.
export const VIDEO_GUIDES = [
  {
    slug: 'happywun-45-second',
    titleBn: 'হ্যাপিওয়ান দিয়ে ৪৫ সেকেন্ডের ভিডিও',
    titleEn: 'A 45-second video with HappyWan',
    stepsBn: [
      'প্রথমে গল্পটা লিখুন — কে, কোথায়, কী বলবে।',
      'সংলাপ বাংলায় লিখুন, সময় ৪৫ সেকেন্ডের মধ্যে রাখুন।',
      '৪৮০p দিয়ে শুরু করুন — খরচ কম, fal-এ প্রথম ৭ দিন ছাড় আছে।',
      'ভিডিও পেয়ে গেলে শব্দ আর সংলাপ মিলেছে কি না দেখে নিন।',
    ],
    stepsEn: [
      'Write the story first — who, where, what they say.',
      'Write the dialogue in Bangla, within 45 seconds.',
      'Start at 480p — cheaper, and fal has a discount for the first 7 days.',
      'Check the sound and dialogue match when the video arrives.',
    ],
    priceBn: 'পেইড: ৪৮০p $০.০৫/সেকেন্ড থেকে।',
    priceEn: 'Paid: from $0.05/sec at 480p.',
    url: 'https://www.alibabacloud.com/blog/alibabas-new-video-model-can-generate-up-to-50%25-longer-outputs_603855',
  },
  {
    slug: 'grok-university-video-course',
    titleBn: 'ফ্রি ভিডিও কোর্স — গ্রক ইউনিভার্সিটি',
    titleEn: 'Free video courses — Grok University',
    stepsBn: [
      'learn.grok.com-এ যান — কোনো পেমেন্ট লাগে না।',
      '৬টি কোর্সের মধ্যে প্রথম কোর্সটি দিয়ে শুরু করুন।',
      'প্রতিদিন ৩০ মিনিট করে শিখুন, নিজের গতিতে।',
      '৪টি কোর্স শেষ করলে ব্যাজ পাওয়া যায়।',
    ],
    stepsEn: [
      'Go to learn.grok.com — no payment needed.',
      'Start with the first of the 6 courses.',
      'Learn 30 minutes a day, at your own pace.',
      'Badges are given on 4 of the courses.',
    ],
    priceBn: 'সম্পূর্ণ ফ্রি।',
    priceEn: 'Completely free.',
    url: 'https://learn.grok.com/',
  },
  {
    slug: 'prothom-reels-video',
    titleBn: 'প্রথম রিলস ভিডিও বানানোর তালিকা',
    titleEn: 'Checklist for your first Reels video',
    stepsBn: [
      'গল্প ৪৫ সেকেন্ডের মধ্যে রাখুন — একটানা গল্প ভালো চলে।',
      'বাংলা সংলাপ লিখুন, যাতে সবাই বোঝে।',
      'ছবির কাজে ন্যানো ব্যানানা ৩ (ফ্রি) আর ভিডিওর কাজে হ্যাপিওয়ান ব্যবহার করুন।',
      'পোস্ট করার আগে শব্দ ঠিক আছে কি না দেখে নিন।',
    ],
    stepsEn: [
      'Keep the story within 45 seconds — one continuous story works best.',
      'Write the dialogue in Bangla so everyone understands.',
      'Use Nano Banana 3 (free) for photos and HappyWan for video.',
      'Check the sound before posting.',
    ],
    priceBn: 'ছবি ফ্রি, ভিডিও পেইড।',
    priceEn: 'Photos free, video paid.',
    url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/',
  },
];
