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
