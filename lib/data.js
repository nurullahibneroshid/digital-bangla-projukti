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
    slug: 'anthropic-explore',
    verified: true,
    date: '2026-12-10',
    category: 'Khobor',
    source: 'Superhuman',
    url: 'https://www.superhuman.ai/p/anthropic-launches-its-own-take-on-an-app-store',
    priceBn: 'ব্রাউজ ফ্রি, লগইন লাগে না; নিজের প্রোফাইল বানাতে আল্ট্রা লাগে।',
    priceEn: 'Free to browse, no login needed; an Ultra plan is needed to create a profile.',
    titleBn: 'অ্যানথ্রপিকের Explore — অন্যের বানানো ক্লড জিনিস এখন নিজে ব্যবহার করুন',
    titleEn: "Anthropic's Explore — use Claude creations made by others",
    titleBl: 'Anthropic Explore — onner banano Claude jinish ekhon nije bebohar korun',
    bodyBn:
      'অ্যানথ্রপিক ক্লডে নতুন Explore ট্যাব এনেছে — এখানে অন্যের বানানো পাবলিক আর্টিফ্যাক্ট লগইন ছাড়াই দেখে ব্যবহার করা যায়, আর পছন্দ হলে ‘make your own’ চেপে নিজের মতো সাজানো যায়। টিম ও এন্টারপ্রাইজ অ্যাকাউন্টে দলের ভেতরে শেয়ার করা যায়, আর আল্ট্রা গ্রাহকরা নিজের প্রোফাইল বানিয়ে কাজ দেখাতে পারেন। এখনো ইউরোপ ও যুক্তরাজ্যে আসেনি।',
    bodyEn:
      "Anthropic has added a new Explore tab to Claude, where anyone can browse and use public artifacts made by other people with no login needed, and press 'make your own' to remix one. Team and Enterprise accounts can share work internally, and Ultra subscribers can create a profile to showcase their work. It is not available in the EU or UK yet.",
    bodyBl:
      'Anthropic Claude e notun Explore tab eneche — onner banano public artifact login charai dekhe bebohar kora jay, pochondo hole make your own chepe nijer moto sajano jay. Team ar Enterprise e doler bhetore share kora jay, Ultra grahokra nijer profile baniye kaj dekhate paren. Ekhono Europe ar UK te aseni.',
    angleBn: 'লগইন ছাড়াই অন্যের বানানো জিনিস ব্যবহার করুন — নিজের কাজের জন্য তৈরি টেমপ্লেট খুঁজে পাবেন।',
    angleEn: 'Use what others built, with no login — find ready templates for your own work.',
  },
  {
    slug: 'openai-water-debate',
    verified: true,
    date: '2026-12-10',
    category: 'Khobor',
    source: 'The Rundown',
    url: 'https://www.therundown.ai/articles/openai-tries-to-settle-the-ai-water-debate',
    priceBn: 'খবর — ফ্রিতে পড়া যায়, কোনো মূল্য নেই।',
    priceEn: 'News — free to read, no price.',
    titleBn: 'একটা চ্যাটজিপিটি প্রশ্নে পানি লাগে মাত্র একটা তিলের সমান',
    titleEn: 'One ChatGPT question uses about a sesame seed of water',
    titleBl: 'Ekta ChatGPT proshne pani lage matro ekta tiler soman',
    bodyBn:
      'ওপেনএআই নিজে মেপে জানিয়েছে — একটা সাধারণ চ্যাটজিপিটি প্রশ্নে ডেটা সেন্টারে ০.০০২ মিলিলিটার পানি আর টিভি ১৫ সেকেন্ড চলার সমান বিদ্যুৎ লাগে। মার্চ থেকে জুলাইয়ের মধ্যে গড় বিদ্যুৎ ব্যবহার প্রায় ২৫% আর ডেটা সেন্টারের পানি প্রায় অর্ধেক কমেছে, মূলত সফটওয়্যারের উন্নতিতে। তবে এটা মাত্র এক মাসের হিসাব — প্রশিক্ষণের খরচ আর মোট ক্ষমতার প্রায় চার ভাগের তিন ভাগ এর বাইরে।',
    bodyEn:
      'OpenAI has measured it itself — a typical ChatGPT query uses 0.002 mL of datacentre water and as much electricity as a TV running for 15 seconds. Average electricity use fell about 25% from March to July, and datacentre water roughly halved, mostly from software gains. But this is a one-month snapshot — training costs and about three-quarters of inference capacity are outside it.',
    bodyBl:
      'OpenAI nije mepe janiyeche — ekta sadharon ChatGPT proshne data centre e 0.002 millilitre pani ar TV 15 second cholar soman bidyut lage. March theke July er moddhe gor bidyut bebohar pray 25% ar pani pray ordhek komeche. Tobe eta matro ek masher hisab — proshikkhoner khoroch ar mot khomotar pray tin bhag er baire.',
    angleBn: 'এআইয়ের পানি-বিদ্যুৎ নিয়ে তর্কে এবার আসল সংখ্যা এলো — তবে পুরো হিসাব এখনো বাকি।',
    angleEn: 'Real numbers enter the debate over AI water and power — but the full accounting is still missing.',
  },
  {
    slug: 'chatgpt-24h-timeout',
    verified: true,
    date: '2026-12-10',
    category: 'Nirapotta',
    source: 'The Neuron',
    url: 'https://www.theneurondaily.com/p/openai-added-a-24-hour-chatgpt-timeout',
    priceBn: 'খবর — ফ্রিতে পড়া যায়, কোনো মূল্য নেই।',
    priceEn: 'News — free to read, no price.',
    titleBn: 'চ্যাটজিপিটি এখন সহিংস কথায় চ্যাট বন্ধ করে ২৪ ঘণ্টা বিরতি দেবে',
    titleEn: 'ChatGPT will now end chats over violent talk and pause accounts for 24 hours',
    titleBl: 'ChatGPT ekhon sohingso kothay chat bondho kore 24 ghonta biroti dibe',
    bodyBn:
      'ওপেনএআই চ্যাটজিপিটিতে নতুন সুরক্ষা চালু করেছে — কেউ বারবার সহিংসতার দিকে কথা ঠেললে প্রথমে চ্যাটের ভেতরে সতর্কবার্তা আসবে, তারপর চ্যাট বন্ধ করে কারণ জানিয়ে সংকট-সেবার ঠিকানা দেওয়া হবে, আর বারবার হলে অ্যাকাউন্ট ২৪ ঘণ্টার জন্য বিরতি পাবে। খবর পড়া বা সহিংসতা নিয়ে সাধারণ আলোচনায় এটা চলবে না। কিশোরদের ক্ষেত্রে বাবা-মা বা শিক্ষককে জানানো হবে। ওপেনএআই বলছে, এই সুরক্ষা থাকা অ্যাকাউন্টগুলো থেকে ঝুঁকির বার্তা ৪৩% কমেছে — তবে নমুনার আকার বা সময়সীমা জানানো হয়নি।',
    bodyEn:
      'OpenAI has rolled out new ChatGPT protections — when someone keeps steering a chat toward violence, an in-chat warning comes first, then the chat is ended with an explanation and a crisis-service referral, and repeat behaviour can pause the account for 24 hours. Talking about violence, like reading the news, is not affected. Teens are pointed to a parent or teacher. OpenAI says accounts with the protections sent 43% fewer messages signalling possible risk — but it gave no sample size or time frame.',
    bodyBl:
      'OpenAI ChatGPT te notun surokkha chalu koreche — keu barbar sohingso tar dike kotha thelle prothome chater bhetore sotorkobarta asbe, tarpor chat bondho kore karon janiye songkot-sebar thikana dewa hobe, ar barbar hole account 24 ghontar jonno biroti pabe. Khobor pora ba sohingso ta niye sadharon alochonay eta cholbe na. Kishorder khetre baba-ma ba shikkhok ke janano hobe.',
    angleBn: 'চ্যাটবট এখন শুধু কথা বলে না, কাজও করে — তাই নিরাপত্তার নিয়মও বদলাচ্ছে।',
    angleEn: 'Chatbots now act, not just talk — so the safety rules are changing too.',
  },
  {
    slug: 'tencent-worldrender',
    verified: true,
    date: '2026-12-10',
    category: 'Video',
    source: 'Min Choi',
    url: 'https://arxiv.org/abs/2612.11702',
    priceBn: 'ফ্রি গবেষণা — পেপার, কোড আর বেঞ্চমার্ক খোলা; পুরো ডেটাসেট এখনো আসেনি।',
    priceEn: 'Free research — paper, code and benchmark open; the full dataset is still to come.',
    titleBn: 'টেনসেন্টের WorldRender — ভিডিওর জগৎ এখন জায়গা মনে রাখবে',
    titleEn: "Tencent's WorldRender — video worlds that remember places",
    titleBl: 'Tencent WorldRender — videor jogot ekhon jayga mone rakhbe',
    bodyBn:
      'টেনসেন্টের গবেষকরা WorldRender এনেছেন — ৪,১১০টি আনরিয়েল ইঞ্জিন ভিডিওর ডেটাসেট, যা ভিডিও-ওয়ার্ল্ড মডেলকে শেখায় ক্যামেরা ঘুরে এলে আগের জায়গাটা একইভাবে আঁকতে। প্রতিটি ভিডিওর সঙ্গে রঙিন ও সাদা-বাক্স ৩ডি নমুনা, গভীরতা আর চলাচলের তথ্য দেওয়া আছে। ইনফারেন্স কোড, মিনিম্যাক্স H3-এর জন্য LoRA আর পুনরায় দেখার বেঞ্চমার্ক খোলা আছে; পুরো প্রায় ৬–৭ টেরাবাইট ডেটাসেট এখনো আসেনি।',
    bodyEn:
      'Tencent researchers have released WorldRender, a dataset of 4,110 Unreal Engine videos that teaches video world models to render a location consistently when the camera comes back. Each video comes with coloured and white-box 3D proxies, depth and motion data. Inference code, a LoRA adapter for MiniMax H3 and a revisit benchmark are open; the full roughly 6–7 TB dataset is still to come.',
    bodyBl:
      'Tencent er gobeshokra WorldRender enecheen — 4,110 ta Unreal Engine videor dataset, ja video-world model ke shekhay camera ghure ele ager jaygata eki bhabe akte. Protiti videor songe rongin ar sada-box 3D nomuna, gobhirota ar cholacholer tottho dewa ache. Inference code, MiniMax H3 er jonno LoRA ar punoray dekhar benchmark khola ache; puro pray 6-7 terabyte dataset ekhono aseni.',
    angleBn: 'ভিডিওতে একই জায়গায় ফিরে গেলে দৃশ্য বদলে যাওয়া — এই সমস্যার সমাধানের পথে বড় ধাপ।',
    angleEn: 'A big step toward fixing the problem of scenes changing when a video camera returns to the same place.',
  },
  {
    slug: 'claude-duet',
    verified: true,
    date: '2026-12-10',
    category: 'Coding',
    source: 'FutureTools',
    url: 'https://dev.to/paullovelace/claude-duet-is-out-of-preview-a-proactive-agent-on-pro-max-ultra-and-team-3c1k',
    priceBn: 'আলাদা চার্জ নেই — ক্লড প্রো $২০/মাস থেকে শুরু; ইউরোপ/যুক্তরাজ্য/সুইজারল্যান্ডে এখনো নেই।',
    priceEn: 'No separate charge — from Claude Pro at $20/month; not in the EEA, UK or Switzerland yet.',
    titleBn: 'ক্লড ডুয়েট — নিজে থেকে আপনার কাজ শুরু করা এজেন্ট, এখন ১৫০টির বেশি দেশে',
    titleEn: 'Claude Duet — the agent that starts your work by itself, now in 150+ countries',
    titleBl: 'Claude Duet — nije theke apnar kaj shuru kora agent, ekhon 150 tir beshi deshe',
    bodyBn:
      'অ্যানথ্রপিকের Claude Duet গবেষণা প্রিভিউ থেকে বেরিয়ে ১৫০টির বেশি দেশে চালু হয়েছে — ওয়েটলিস্ট আর নেই। এটি আলাদা অ্যাপে চলে, আপনার ইমেইল, ক্যালেন্ডার আর টুল দেখে নিজেই কাজ ধরে, প্রতিদিন সকালে ব্রিফ দেয়। ক্লড Opus 5.5-এ চলে, নিজের ক্লাউড কম্পিউটারে কাজ করে। প্রো, ম্যাক্স, আল্ট্রা ও টিম প্ল্যানে আলাদা চার্জ ছাড়াই মিলবে; ইউরোপীয় অর্থনৈতিক অঞ্চল, যুক্তরাজ্য ও সুইজারল্যান্ডে এখনো আসেনি।',
    bodyEn:
      'Anthropic\'s Claude Duet has left research preview and launched in more than 150 countries, with no waitlist. It runs as a separate app, checks your email, calendar and tools, picks up tasks without being asked, and sends a morning brief. It runs on Claude Opus 5.5 on its own cloud computer. It is included in Pro, Max, Ultra and Team plans at no extra charge; the EEA, UK and Switzerland are excluded for now.',
    bodyBl:
      'Anthropic er Claude Duet gobeshona preview theke beriye 150 tir beshi deshe chalu hoyeche — waitlist ar nei. Eti alada app e chole, apnar email, calendar ar tool dekhe nijei kaj dhore, protidin sokale brief dey. Claude Opus 5.5 e chole, nijer cloud computer e kaj kore. Pro, Max, Ultra ar Team plan e alada charge charai milbe; Europe, UK ar Switzerland e ekhono aseni.',
    angleBn: 'প্রম্পট লেখার অপেক্ষা নয় — এজেন্ট নিজেই কাজ খুঁজে নেবে, আপনি শুধু দেখে নেবেন।',
    angleEn: 'No waiting for a prompt — the agent finds the work itself; you just review it.',
  },
  {
    slug: 'gpt-6-2-astra',
    verified: true,
    date: '2026-12-10',
    category: 'Shikha',
    source: 'FutureTools',
    url: 'https://aiincontext.com/articles/openai-s-gpt-6-2-astra-matches-expert-cryo-em-resolutions-on-new-100-task-benchm',
    priceBn: 'গবেষণাপত্র — ফ্রিতে পড়া যায়; কোনো পণ্য বা দাম নেই।',
    priceEn: 'Research paper — free to read; no product or price.',
    titleBn: 'GPT-6.2 Astra — প্রোটিনের গঠন এখন ঘণ্টায়, সপ্তাহ নয়',
    titleEn: 'GPT-6.2 Astra — protein structures in hours, not weeks',
    titleBl: 'GPT-6.2 Astra — protein er gothon ekhon ghontay, soptaho noy',
    bodyBn:
      'ওপেনএআই ও লিগো বায়োসায়েন্সেস নতুন CryoAnalysisBench এনেছে — ১০০টি কাজের বেঞ্চমার্ক, যেখানে GPT-6.2 Astra কাঁচা ক্রায়ো-ইএম মাইক্রোস্কোপ ভিডিও থেকে প্রোটিনের ৩ডি মানচিত্র বানায়। তিনটি সাধারণ নমুনায় এটি বিশেষজ্ঞদের ফলের ০.১ অ্যাংস্ট্রমের মধ্যে পৌঁছেছে (অ্যাপোফেরিটিন ১.৫০ Å), নিজেই কোড লিখে, বিশেষ সফটওয়্যার ছাড়াই। সপ্তাহের কাজ ঘণ্টায় শেষ হয়েছে। তবে এটি গবেষণাপত্র মাত্র — স্বাধীন যাচাই হয়নি, আর কিনতে পাওয়া যায় না।',
    bodyEn:
      'OpenAI and Ligo Biosciences have released CryoAnalysisBench, a 100-task benchmark where GPT-6.2 Astra rebuilds 3D protein maps from raw cryo-EM microscope movies. On three standard specimens it came within 0.1 Å of expert results (apoferritin 1.50 Å), writing its own code without specialist software. Work that took weeks finished in hours. But this is a research preprint — no independent replication yet, and there is nothing to buy.',
    bodyBl:
      'OpenAI ar Ligo Biosciences notun CryoAnalysisBench eneche — 100 ta kajer benchmark, jekhane GPT-6.2 Astra kacha cryo-EM microscope video theke protein er 3D manchitro banay. Tin ti sadharon nomunay eti biseshoggoder foler 0.1 angstrom er moddhe poucheche (apoferritin 1.50 Å), nijei code likhe, bishesh software charai. Soptaher kaj ghontay shesh hoyeche. Tobe eti gobeshonapotro matro — swadhin jachai hoyni, ar kinte pawa jay na.',
    angleBn: 'ওষুধ আবিষ্কারের ধীরতম ধাপে গতি আসছে — তবে দাবির পেছনে এখনো শুধু নির্মাতার নিজের পরীক্ষা।',
    angleEn: 'Speed is coming to the slowest step of drug discovery — though only the maker\'s own tests back the claim so far.',
  },
  {
    slug: 'anthropic-2028-prediction',
    verified: true,
    date: '2026-12-10',
    category: 'Khobor',
    source: 'FutureTools',
    url: 'https://www.anthropic.com/research/acceleration-in-ai-capabilities',
    priceBn: 'খবর — গবেষণাপত্র ফ্রিতে পড়া যায়।',
    priceEn: 'News — the working paper is free to read.',
    titleBn: '২০২৮ সালের মধ্যে এআই কি সেরা মানুষকেও ছাড়িয়ে যাবে?',
    titleEn: 'Will AI pass the best humans by 2028?',
    titleBl: '2028 saler moddhe AI ki sera manushkeo chariye jabe?',
    bodyBn:
      'অ্যানথ্রপিক ইনস্টিটিউটের গবেষণাপত্র বলছে — ২১৬টি হিসাবের ৬৯%-এ এআই ২০২৮ সালের শেষে সেরা মানুষের চেয়ে অনেক বেশি সক্ষম হবে, যদি গতি ইচ্ছে করে কমানো না হয়। তাদের মাপকাঠি AECI এখন প্রায় ১৮৬; ৩০০ ছাড়ালে তা GPT-2 থেকে আজকের অগ্রগতির মতো বড় লাফ হবে। তবে লেখকরা নিজেরাই বলছেন, সংখ্যায় অনিশ্চয়তা অনেক — এটা হিসাবের ফল, পূর্বাভাস নয়।',
    bodyEn:
      'A working paper from the Anthropic Institute says that in 69% of 216 modelled cases, AI becomes vastly more capable than the best humans at most cognitive tasks by the end of 2028, unless progress is deliberately slowed. Their yardstick, the AECI, stands near 186 today; passing 300 would be as large a leap as from GPT-2 to today. The authors themselves stress big uncertainties — this is a model result, not a prediction.',
    bodyBl:
      'Anthropic Institute er gobeshonapotro bolche — 216 ta hisaber 69%-e AI 2028 saler sheshe sera manusher cheye onek beshi sokkhom hobe, jodi goti icche kore komano na hoy. Tader mapkathi AECI ekhon pray 186; 300 charale ta GPT-2 theke ajker oggrogotir moto boro laf hobe. Tobe lekhokra nijerai bolchen, sonkhay onishchoyota onek — eta hisaber fol, purvabhas noy.',
    angleBn: 'এআইয়ের গতি নিয়ে বড় প্রশ্ন — উত্তর এখনো হিসাবে, বাস্তবে নয়।',
    angleEn: 'The big question about AI\'s pace — answered in models so far, not in reality.',
  },
  {
    slug: 'gemini-transcribe-1',
    verified: true,
    date: '2026-12-10',
    category: 'Lekha',
    source: 'FutureTools',
    url: 'https://the-decoder.com/google-releases-gemini-transcribe-1-and-gemini-transcribe-live-1-with-lower-prices-and-fewer-errors/',
    priceBn: 'ফ্রি স্তর আছে; পেইডে ঘণ্টায় প্রায় $০.১৯ (ট্রান্সক্রাইব ১) ও $০.৩৮ (লাইভ ১)।',
    priceEn: 'Free tier available; paid from about $0.19/hour (Transcribe 1) and $0.38/hour (Live 1).',
    titleBn: 'গুগলের জেমিনি ট্রান্সক্রাইব ১ — ৮ ঘণ্টার অডিও লেখায় বদলে নিন',
    titleEn: "Google's Gemini Transcribe 1 — turn 8 hours of audio into text",
    titleBl: 'Google Gemini Transcribe 1 — 8 ghontar audio lekhay bodle nin',
    bodyBn:
      'গুগল দুটি নতুন স্পিচ-টু-টেক্সট মডেল এনেছে — Gemini Transcribe 1 (রেকর্ড করা অডিও) আর Gemini Transcribe Live 1 (লাইভ কল)। Transcribe 1 একসঙ্গে ৮ ঘণ্টার অডিও নেয়, ৯৩টি ভাষায় কাজ করে, ১৫ মিনিটের কম রেকর্ডিংয়ে ৮ জন বক্তা আলাদা করে, আর ভুল মাত্র ২.২%। Live 1 লাইভ কলে সরাসরি লেখে, ৮৮টি ভাষায়। জেমিনি API, AI Studio, জেমিনি অ্যাপ আর ইউটিউবের অটো ক্যাপশনে আসছে।',
    bodyEn:
      'Google has released two new speech-to-text models — Gemini Transcribe 1 for recorded audio and Gemini Transcribe Live 1 for live calls. Transcribe 1 takes up to 8 hours of audio in one request, covers 93 languages, separates up to 8 speakers on recordings under 15 minutes, and reports a 2.2% word error rate. Live 1 transcribes calls in real time in 88 languages. They are coming to the Gemini API, AI Studio, the Gemini app and YouTube automatic captions.',
    bodyBl:
      'Google duti notun speech-to-text model eneche — Gemini Transcribe 1 (record kora audio) ar Gemini Transcribe Live 1 (live call). Transcribe 1 eksonge 8 ghontar audio ney, 93 ta bhashay kaj kore, 15 minuter kom recording e 8 jon bokta alada kore, ar bhul matro 2.2%. Live 1 live call e sorasori lekhe, 88 ta bhashay. Gemini API, AI Studio, Gemini app ar YouTube er auto caption e asche.',
    angleBn: 'মিটিং, ক্লাস আর ইন্টারভিউয়ের লম্বা অডিও — এখন লেখায় পাবেন, কম ভুলে।',
    angleEn: 'Long meeting, class and interview audio — now as text, with fewer errors.',
  },
  {
    slug: 'microsoft-ai-limits-law',
    verified: true,
    date: '2026-12-09',
    category: 'Nirapotta',
    source: 'The Neuron',
    url: 'https://www.theneurondaily.com/p/microsoft-wants-ai-limits-in-law',
    priceBn: 'খবর — ফ্রিতে পড়া যায়, কোনো মূল্য নেই।',
    priceEn: 'News — free to read, no price.',
    titleBn: 'মাইক্রোসফট চায় আইন — এআইয়ের বিপজ্জনক শক্তিতে লাগাম',
    titleEn: 'Microsoft wants a law to rein in the riskiest AI powers',
    titleBl: 'Microsoft chay aain — AI er bipodjonok shoktite lagam',
    bodyBn:
      'মাইক্রোসফটের প্রেসিডেন্ট ব্র্যাড স্মিথ কংগ্রেসকে বলেছেন — কোড ভাঙা আর নিজে নিজে উন্নত হওয়ার মতো ঝুঁকিপূর্ণ এআই ক্ষমতার ওপর আইন চাই, ২০২৭ সালের প্রথমার্ধে। সরকার শীর্ষ মডেল পরীক্ষা করে ঝুঁকিপূর্ণ মডেল থামাতে পারবে, আর ক্লাউড কোম্পানিকে ব্যবহারকারী যাচাই করতে হবে। এরই মধ্যে অ্যানথ্রপিক ক্লডের নিয়মে নতুন করে এনক্রিপশন ভাঙা খোঁজা নিষিদ্ধ করেছে — এমনকি যাচাই করা গবেষকদের জন্যও ছাড় নেই। এখনো কিছুই আইন হয়নি।',
    bodyEn:
      'Microsoft president Brad Smith has asked Congress to legislate limits on the riskiest AI capabilities, such as code-breaking and unsupervised self-upgrading AI, aiming for a law in the first half of 2027. The government would test top models before release and be able to delay or halt risky ones, and cloud companies would have to check who uses their most powerful AI. Anthropic has already written a ban into Claude\'s rules against finding new ways to break widely used encryption, with no exception even for vetted researchers. None of this is law yet.',
    bodyBl:
      'Microsoft er President Brad Smith Congress ke bolechen — code bhanga ar nije nije unnoto howar moto jhunkipurno AI khomotar opor aain chai, 2027 saler prothomardhe. Sorkar shirsho model porikkha kore jhunkipurno model thamate parbe, ar cloud company ke beboharkari jachai korte hobe. Eroi moddhe Anthropic Claude er niyome notun kore encryption bhanga khoja nishiddho koreche — emonki jachai kora gobeshokder jonno o char nei. Ekhono kichui aain hoyni.',
    angleBn: 'আপনার ব্যাংক লগইন আর ব্যক্তিগত চ্যাট যে গণিতে সুরক্ষিত, তার ভবিষ্যৎ নিয়ে সিদ্ধান্ত হচ্ছে এখনই।',
    angleEn: 'Decisions are being made now about the maths that protects your bank login and private chats.',
  },
  {
    slug: 'matt-wolfe-sneaky-breakthroughs',
    verified: true,
    date: '2026-12-09',
    category: 'Video',
    source: 'FutureTools',
    url: 'https://www.youtube.com/watch?v=Bf2pAcn394M',
    priceBn: 'ভিডিও ফ্রি; ভেতরের টুলের দাম আলাদা — FLUX 3.1 API ছবি প্রতি প্রায় $০.০১৫।',
    priceEn: 'Video free; tools inside priced separately — FLUX 3.1 API about $0.015 per image.',
    titleBn: 'ম্যাট উলফের ১১টি চমক — GTA খেলা এজেন্ট থেকে ৪ সেকেন্ডের ছবি সাজানো',
    titleEn: "Matt Wolfe's 11 breakthroughs — from a GTA-playing agent to 4-second photo edits",
    titleBl: 'Matt Wolfe er 11 ta chomok — GTA khela agent theke 4 second er chobi sajano',
    bodyBn:
      'ম্যাট উলফের নতুন ভিডিওতে ১১টি এআই ডেমো আছে, যা তার সাপ্তাহিক খবরে জায়গা পায়নি — কন্ট্রোলার চেপে GTA খেলা MOSS-ZETA এজেন্ট, এক ছবি থেকে 3D সেট বানানো Simulon Spaces, প্রায় ৪ সেকেন্ডে ছবি সাজানো Black Forest Labs FLUX 3.1, মুখের দিকে তাকিয়ে কথা বলা Nuance Labs অ্যাভাটার, আর এক ছবি ও অডিও থেকে ১০ মিনিটের বেশি কথা বলা মাথা বানানো LongCat Video Avatar 1.6। তবে অনেক দাবি কোম্পানির নিজের পরীক্ষার — স্বাধীন যাচাই হয়নি।',
    bodyEn:
      "Matt Wolfe's new video rounds up 11 AI demos that missed his weekly news show — the MOSS-ZETA agent that plays GTA by pressing controller buttons, Simulon Spaces turning one image into a 3D set, Black Forest Labs FLUX 3.1 editing images in about 4 seconds, Nuance Labs video-call avatars that react to your face, and LongCat Video Avatar 1.6 making a talking head from one photo and audio. But many claims rest on company tests, with no independent verification.",
    bodyBl:
      'Matt Wolfe er notun videote 11 ta AI demo ache, ja tar saptahik khobore jayga payni — controller chepe GTA khela MOSS-ZETA agent, ek chobi theke 3D set banano Simulon Spaces, pray 4 second e chobi sajano Black Forest Labs FLUX 3.1, mukher dike takiye kotha bola Nuance Labs avatar, ar ek chobi o audio theke 10 minuter beshi kotha bola matha banano LongCat Video Avatar 1.6. Tobe onek dabi company er nijer porikkhar — swadhin jachai hoyni.',
    angleBn: 'বড় খবরের আড়ালে থাকা ছোট চমক — দেখে নিন, ভবিষ্যৎ এখানেই লুকিয়ে।',
    angleEn: 'Small wonders hiding behind the big news — the future is tucked away here.',
  },
  {
    slug: 'yik-chan-885-gadget-gag',
    verified: true,
    date: '2026-12-09',
    category: 'Video',
    source: 'Sifu Yik Chan',
    url: 'https://sifuyik.substack.com/p/885-viral-video-prompt-viral-gadget',
    priceBn: 'প্রম্পট ফ্রিতে পড়া যায়; ভিডিও বানানোর টুলের দাম আলাদা।',
    priceEn: 'Prompts free to read; video-making tools priced separately.',
    titleBn: 'সিফু ইক চ্যানের ভাইরাল গ্যাজেট গ্যাগ — ভ্রুর ছাতা থেকে বৃষ্টির টুপি',
    titleEn: "Sifu Yik Chan's viral gadget gag — from eyebrow umbrellas to a rain hat",
    titleBl: 'Sifu Yik Chan er viral gadget gag — bhrur chata theke brishtir tupi',
    bodyBn:
      'সিফু ইক চ্যানের #885 পোস্টে ক্রিসমাসের ভাইরাল ভিডিও প্রম্পটের গুচ্ছ আছে — ভ্রুর ছাতা, চশমার ওয়াইপার, বৃষ্টির পানি ধরা টুপি, দাড়ি গলানোর যন্ত্র! প্রতিটি ৯:১৬, ১০ সেকেন্ড, একটানা শট, একজন বক্তার ইংরেজি সংলাপ। প্রথম ফ্রেমের ছবির প্রম্পট আর ছবি-থেকে-ভিডিও প্রম্পট — দুটোই দেওয়া, শব্দের নকশাসহ। কপি-পেস্ট করে Seedance বা Kling-এর মতো টুলে ব্যবহার করা যায়।',
    bodyEn:
      "Sifu Yik Chan's #885 post is a bundle of Christmas viral-video prompts — eyebrow umbrellas, glasses windscreen-wipers, a rain-gutter hat, a beard defroster! Each is 9:16, 10 seconds, a single continuous take, with English dialogue from one speaker. Every gag comes with a first-frame image prompt and an image-to-video prompt, with sound design included. Copy-paste them into tools like Seedance or Kling.",
    bodyBl:
      'Sifu Yik Chan er #885 poste Christmas er viral video prompter guccho ache — bhrur chata, choshmar wiper, brishtir pani dhora tupi, dari golanor jontro! Protiti 9:16, 10 second, ektana shot, ekjon boktar Ingreji songlap. Prothom framer chobir prompt ar chobi-theke-video prompt — dutoi dewa, shobder nokshasoho. Copy-paste kore Seedance ba Kling er moto tool e bebohar kora jay.',
    angleBn: 'কপি-পেস্ট প্রম্পট — ক্রিসমাসের মজার ভিডিও বানান, নিজে ভাবতে হবে না।',
    angleEn: 'Copy-paste prompts — make a funny Christmas video without thinking one up yourself.',
  },
  {
    slug: 'juice-1-design-taste',
    verified: true,
    date: '2026-12-07',
    category: 'Chobi',
    source: 'Superhuman',
    url: 'https://www.superhuman.ai/p/ex-anthropic-engineer-s-design-tool-goes-viral',
    priceBn: 'গবেষণা প্রিভিউ — হাতে-কলমে পরীক্ষায় ডিজাইন প্রতি $০.৬৪–$২.২১।',
    priceEn: 'Research preview — hands-on tests cost $0.64–$2.21 per design.',
    titleBn: 'Juice-1 — ডিজাইনে রুচি শেখা প্রথম মডেল, ব্রিফ পড়ে ওয়েবপেজ বানায়',
    titleEn: 'Juice-1 — the first design-taste model, building web pages from a brief',
    titleBl: 'Juice-1 — design e ruchi shekha prothom model, brief pore webpage banay',
    bodyBn:
      'প্রাক্তন অ্যানথ্রপিক ইঞ্জিনিয়ার পিয়েত্রো শিরানোর Juice-1 — ২৭ বিলিয়ন প্যারামিটারের মডেল, যা ডিজাইনারের মতো ভেবে কাজ করে। ব্রিফ পড়ে সম্পূর্ণ HTML পেজ বানায়, ছবিসহ। গবেষণা প্রিভিউ অ্যাপ, API আর কোডিং এজেন্টের প্লাগইন দিয়ে ব্যবহার করা যায়। নিজের Slop Off পরীক্ষায় ৯২% পেজ ‘স্লপ’মুক্ত বলে দাবি — তবে এটা কোম্পানির নিজের পরীক্ষা, স্বাধীন যাচাই হয়নি, আর ফল একবার থেকে আরেকবারে বদলায়।',
    bodyEn:
      "Juice-1, from ex-Anthropic engineer Pietro Schirano, is a 27-billion-parameter model trained to reason like a designer. It reads a brief and builds a finished HTML page, photos included. It is available as a research-preview app, an API and a plugin for coding agents. On its own Slop Off test it claims 92% of pages came out slop-free — but that is the company's own benchmark, with no independent verification, and results vary from run to run.",
    bodyBl:
      'Praktin Anthropic engineer Pietro Schirano er Juice-1 — 27 billion parameter er model, ja designer er moto bhebe kaj kore. Brief pore sompurno HTML page banay, chobisoho. Gobeshona preview app, API ar coding agent er plugin diye bebohar kora jay. Nijer Slop Off porikkhay 92% page slop-mukto bole dabi — tobe eta company er nijer porikkha, swadhin jachai hoyni, ar fol ekbar theke arekbare bodlay.',
    angleBn: 'সাধারণ মডেল কাজের পেজ বানায়, Juice-1 বানায় রুচির পেজ — তবে দাবিটা এখনো যাচাইয়ের অপেক্ষায়।',
    angleEn: 'Ordinary models build working pages; Juice-1 builds tasteful ones — though the claim still awaits verification.',
  },

  {
    slug: 'chatgpt-dots',
    verified: true,
    date: '2026-12-04',
    category: 'Coding',
    source: 'The AI Advantage',
    url: 'https://www.youtube.com/watch?v=jAz1aVwKWzM',
    priceBn: 'চ্যাটজিপিটি প্লাস $২০/মাস থেকে শুরু; ধীরে ধীরে চালু হচ্ছে।',
    priceEn: 'From ChatGPT Plus at $20/month; rolling out gradually.',
    titleBn: 'চ্যাটজিপিটি Dots — $২০ প্ল্যানেই সবসময় চালু থাকা এজেন্ট',
    titleEn: 'ChatGPT Dots — the always-on agent, now on the $20 plan',
    titleBl: 'ChatGPT Dots — $20 plan ei sobsomoy chalu thaka agent',
    bodyBn:
      'ওপেনএআইয়ের সবসময় চালু থাকা এজেন্ট Dots এখন চ্যাটজিপিটি প্লাসে ($২০/মাস) এসেছে — আগে শুধু $১০০ প্রো প্ল্যানে ছিল। Dots নিজের ক্লাউড কম্পিউটারে চলে, ইমেইল সাজানো, মিটিংয়ের প্রস্তুতি, দাম দেখা আর রিফান্ড খোঁজার মতো কাজ করে। ইগর পোগানির ভিডিওতে পাঁচটি উদাহরণ আছে। পড়া-শুধু নজরদারি আর কাজের আগে অনুমোদন — এটাই নিয়ম। ধীরে ধীরে চালু হচ্ছে, তাই সবার অ্যাকাউন্টে এখনো নাও আসতে পারে।',
    bodyEn:
      "OpenAI's always-on agent Dots has come to ChatGPT Plus ($20/month) — it was previously only on the $100 Pro plan. A dot runs on its own cloud computer and handles jobs like triaging email, preparing for meetings, watching for deals and tracking refunds. Igor Pogany's video walks through five examples. The rule is read-only monitoring and explicit approval before acting. It is rolling out gradually, so it may not be on every account yet.",
    bodyBl:
      'OpenAI er sobsomoy chalu thaka agent Dots ekhon ChatGPT Plus e ($20/mash) eseche — age shudhu $100 Pro plan e chilo. Dots nijer cloud computer e chole, email sajano, meeting er prostuti, dam dekha ar refund khojar moto kaj kore. Igor Pogany er videote panchti udahoron ache. Pora-shudhu nojordari ar kajer age onumodon — etai niyom. Dhire dhire chalu hocche, tai sobar account e ekhono nao ashte pare.',
    angleBn: 'আগে $১০০ লাগত, এখন $২০ — সবসময় চালু থাকা এজেন্ট এখন সবার নাগালে।',
    angleEn: 'It used to cost $100; now it is $20 — the always-on agent is within reach.',
  },
  {
    slug: 'genghis-ai-short-film',
    verified: true,
    date: '2026-12-10',
    category: 'Video',
    source: 'Curious Refuge',
    url: 'https://curiousrefuge.com/ai-film-gallery/genghis-birth-of-an-empire-ai-short-film',
    priceBn: 'ফ্রিতে দেখা যায়।',
    priceEn: 'Free to watch.',
    titleBn: 'Genghis: Birth of an Empire — এআইয়ে বানানো ঐতিহাসিক শর্ট ফিল্ম',
    titleEn: 'Genghis: Birth of an Empire — an AI-assisted historical short film',
    titleBl: 'Genghis: Birth of an Empire — AI e banano oitihashik short film',
    bodyBn:
      'কিউরিয়াস রিফিউজের AI Film Gallery-তে নতুন এআই শর্ট ফিল্ম — কন ইগুলডেনের উপন্যাস থেকে নেওয়া, তরুণ তেমুজিনের গল্প: খানের ছেলে থেকে বিতাড়িত, তারপর ক্ষুধা, বন্দিত্ব আর পালিয়ে গিয়ে গোষ্ঠী এক করে চেঙ্গিস হওয়ার পথ। প্রথম পর্ব।',
    bodyEn:
      "A new AI-assisted short film in the Curious Refuge AI Film Gallery — adapted from Conn Iggulden's novel, it follows the young Temujin: from a khan's son to an outcast, then through hunger, captivity and escape to unite the tribes and become Genghis. Episode one.",
    bodyBl:
      'Curious Refuge er AI Film Gallery te notun AI short film — Conn Iggulden er uponyas theke newa, torun Temujin er golpo: khaner chele theke bitarito, tarpor khudha, bonditto ar paliye giye goshthi ek kore Chenggis howar poth. Prothom porbo.',
    angleBn: 'ইতিহাসের গল্প এখন এআইয়ে — সিনেমার মতো করে বানানো শর্ট ফিল্ম দেখুন।',
    angleEn: 'History told with AI — watch a cinematic short film made with AI tools.',
  },
  {
    slug: 'leviathan-ai-short-film',
    verified: true,
    date: '2026-12-10',
    category: 'Video',
    source: 'Curious Refuge',
    url: 'https://curiousrefuge.com/ai-film-gallery/leviathan-ai-short-film',
    priceBn: 'ফ্রিতে দেখা যায়।',
    priceEn: 'Free to watch.',
    titleBn: 'LEVIATHAN — সমুদ্র থেকে ওঠা দৈত্য নিয়ে এআই সাই-ফাই থ্রিলার',
    titleEn: 'LEVIATHAN — an AI sci-fi thriller about a beast rising from the ocean',
    titleBl: 'LEVIATHAN — somudro theke otha doityo niye AI sci-fi thriller',
    bodyBn:
      'মোস্তফা দিশার এআই সাই-ফাই থ্রিলার — শান্ত পারিবারিক ক্রুজে হঠাৎ সমুদ্র থেকে বিশাল কিছু উঠে জাহাজে হামলা করে। একা সাবমেরিন দলকে দশ মিনিটে দৈত্যটিকে গভীরে টেনে নিতে হবে, নইলে অ্যাডমিরালের আঘাতে ২,০০০ যাত্রীসহ জাহাজ ডুববে। প্রায় ৭ মিনিটের ফিল্ম, Higgsfield Talent Contest 2026-এর এন্ট্রি।',
    bodyEn:
      'An AI sci-fi thriller by Mostafa Disha — a quiet family cruise is shattered when something colossal rises from the open ocean and attacks the ship. A lone submarine crew has ten minutes to lure the creature into the deep before an admiral launches a strike that could sink the ship and its 2,000 passengers. About 7 minutes; an entry in the Higgsfield Talent Contest 2026.',
    bodyBl:
      'Mostafa Disha er AI sci-fi thriller — shanto paribarik cruise e hothat somudro theke bishal kichu uthe jahaje hamla kore. Eka submarine dolke dosh minute doityotike gobhire tene nite hobe, noile admiraler aghate 2,000 jatrishoho jahaj dubbe. Pray 7 minuter film, Higgsfield Talent Contest 2026 er entry.',
    angleBn: 'সাত মিনিটের টানটান থ্রিলার — এআই দিয়ে বানানো সিনেমা কতদূর গেছে, দেখে নিন।',
    angleEn: 'A tense seven-minute thriller — see how far AI-made cinema has come.',
  },
  {
    slug: 'last-signal-ai-short-film',
    verified: true,
    date: '2026-12-10',
    category: 'Video',
    source: 'Curious Refuge',
    url: 'https://curiousrefuge.com/ai-film-gallery/last-signal-ai-short-film',
    priceBn: 'ফ্রিতে দেখা যায়।',
    priceEn: 'Free to watch.',
    titleBn: 'LAST SIGNAL — মহামারির পর একা বেঁচে থাকা মানুষের এআই নাটক',
    titleEn: 'LAST SIGNAL — an AI post-apocalyptic drama about a lone survivor',
    titleBl: 'LAST SIGNAL — mohamarir por eka benche thaka manusher AI natok',
    bodyBn:
      'পিয়েত্রো মালেগোরি পরিচালিত এআই নাটক — মহামারির পর একা বেঁচে থাকা জন হারলান ওয়াইমিংয়ের সিডার রিজ ফায়ার লুকআউট টাওয়ারে থাকেন, প্রতি রাতে নয়টায় রেডিওতে নিজের অবস্থান আর সরবরাহের কথা জানিয়ে জিজ্ঞেস করেন — আর কি কেউ আছে? প্রায় সাড়ে ৬ মিনিটের ফিল্ম।',
    bodyEn:
      'An AI drama directed by Pietro Malegori — John Harlan, a lone survivor of an epidemic, lives in the Cedar Ridge fire lookout tower in Wyoming and radios out his position and supplies every night at nine, asking whether anyone is out there. About six and a half minutes.',
    bodyBl:
      'Pietro Malegori porichalito AI natok — mohamarir por eka benche thaka John Harlan Wyoming er Cedar Ridge fire lookout tower e thaken, proti rate noytay radiote nijer obosthan ar sorboraher kotha janiye jiggesh koren — ar ki keu ache? Pray sare 6 minuter film.',
    angleBn: 'একা মানুষের গল্প, এআইয়ের চোখে — ছোট ফিল্ম, বড় অনুভূতি।',
    angleEn: "One person's story through AI eyes — a small film with a big feeling.",
  },

  {
    slug: 'nvidia-anyflow-2',
    verified: false,
    verifyNote: 'Official NVIDIA source not confirmed this run — only a mirror of the X post was retrieved.',
    date: '2026-12-07',
    category: 'Video',
    source: 'Min Choi',
    url: 'https://www.nitter.cf/minchoi/status/2129976542751260988',
    priceBn: 'ফ্রি ওপেন সোর্স বলে জানানো হয়েছে — যাচাই হয়নি।',
    priceEn: 'Reported as free open source — not verified.',
    titleBn: 'NVIDIA AnyFlow 2.0 — ভিডিও মডেলের ধাপ ৮ গুণ কমানোর দাবি',
    titleEn: 'NVIDIA AnyFlow 2.0 — the claim of 8x fewer steps for video models',
    titleBl: 'NVIDIA AnyFlow 2.0 — video model er dhap 8 gun komanor dabi',
    bodyBn:
      'মিন চইয়ের পোস্ট অনুযায়ী, NVIDIA AnyFlow 2.0 ওপেন সোর্স করেছে — বড় ভিডিও মডেলকে ৩২ ধাপের বদলে ৪ ধাপে চালানো যায়, ছবি ও শব্দ একসঙ্গে। তবে এই রানে NVIDIA-এর অফিসিয়াল ঘোষণা যাচাই করা যায়নি — শুধু X পোস্টের একটি মিরর পাওয়া গেছে। তাই এটি Unverified হিসেবে ওয়েবসাইটে থাকছে।',
    bodyEn:
      "According to Min Choi's post, NVIDIA has open-sourced AnyFlow 2.0, turning giant video models into 4-step generators instead of 32, with picture and sound together. But this run could not confirm NVIDIA's official announcement — only a mirror of the X post was retrieved. So it stays on the website as Unverified.",
    bodyBl:
      'Min Choi er post onujayi, NVIDIA AnyFlow 2.0 open source koreche — boro video model ke 32 dhaper bodle 4 dhape chalano jay, chobi o shobdo eksonge. Tobe ei run e NVIDIA er official ghoshona jachai kora jayni — shudhu X poster ekti mirror pawa geche. Tai eti Unverified hisebe website e thakche.',
    angleBn: 'দাবিটি বড়, প্রমাণ এখনো অসম্পূর্ণ — অফিসিয়াল ঘোষণা মিললে আপডেট করা হবে।',
    angleEn: 'A big claim with incomplete proof — it will be updated when the official announcement is found.',
  },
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
    slug: 'apple-homeview-27-3',
    date: '2026-12-10',
    category: 'Technology',
    source: 'The Verge',
    url: 'https://www.theverge.com/tech/1054113/apple-homeview-software-version-27-3-update-ai-assistants',
    verified: true,
    titleBn: 'অ্যাপলের HomeView-এর বড় আপডেট — চ্যাটজিপিটি, জেমিনি আর ক্লড এখন বাড়ির ডিসপ্লেতে',
    titleEn: "Apple's big HomeView update — ChatGPT, Gemini and Claude come to the home display",
    titleBl: 'Apple HomeView er boro update — ChatGPT, Gemini ar Claude ekhon barir display te',
    bodyBn:
      'অ্যাপল HomeView Software 27.3 এনেছে — সম্প্রতি আসা স্মার্ট ডিসপ্লের প্রথম বড় আপডেট। iOS 27.3 বা তার পরের আইফোনের সঙ্গে যুক্ত থাকলে চ্যাটজিপিটি, জেমিনি, ক্লডের মতো তৃতীয় পক্ষের ভয়েস অ্যাপ এখন HomeView-তেই চলবে। সঙ্গে Soundscapes অ্যাপ, সিরির আলাদা আইকন, আর স্মার্ট লক ও গ্যারেজের দরজা খুলতে সিরির সমস্যার সমাধান।',
    bodyEn:
      'Apple has released HomeView Software Version 27.3, the first major update for its recently launched smart display. Third-party voice apps like ChatGPT, Gemini and Claude now appear on the HomeView when paired with an iPhone running iOS 27.3 or later. It also adds a Soundscapes app, a dedicated Siri icon, and fixes a bug that stopped Siri opening smart locks and garage doors.',
    bodyBl:
      'Apple HomeView Software 27.3 eneche — somproti asha smart display er prothom boro update. iOS 27.3 ba tar porer iPhone er songe jukto thakle ChatGPT, Gemini, Claude er moto tritiyo pokkher voice app ekhon HomeView tei cholbe. Songe Soundscapes app, Siri r alada icon, ar smart lock o garager dorja khulte Siri r somosshar somadhan.',
    whyBn: 'বাড়ির ডিসপ্লে এখন এক কোম্পানির সহকারীর মধ্যে আটকে থাকবে না — পছন্দের এআই বেছে নেওয়া যাবে।',
    whyEn: "The home display will no longer be locked to one company's assistant — you can pick the AI you prefer.",
  },
  {
    slug: 'nvidia-stock-huang-bump',
    date: '2026-12-10',
    category: 'Technology',
    source: 'TechCrunch',
    url: 'https://techcrunch.com/2026/12/10/nvidias-stock-gives-back-its-huang-bump-entirely/',
    verified: true,
    titleBn: 'এনভিডিয়ার শেয়ার ফেরত দিলো হুয়াং ফেরার লাভের প্রায় পুরোটা',
    titleEn: "Nvidia's stock gives back almost all of its Huang-return gains",
    titleBl: 'Nvidia er share ferot dilo Huang ferar laver pray purota',
    bodyBn:
      'এনভিডিয়ার শেয়ার বৃহস্পতিবার ৫.৫% পড়ে $১২৫.৫৭-এ বন্ধ হয়েছে — জেনসেন হুয়াং ২৩ নভেম্বর CEO হিসেবে ফেরার পর থেকে লাভের প্রায় পুরোটাই মুছে গেছে। দেরিতে দেওয়া ত্রৈমাসিক ফাইলে নতুন ঝুঁকির কথা বলা হয়েছে, যার মধ্যে রপ্তানি নিয়ম ভাঙার জরিমানাও আছে। ক্লাউড অংশীদার Nscale বলেছে, অর্থায়ন ঠিক না হওয়া পর্যন্ত পশ্চিম ভার্জিনিয়ার বড় ডেটা সেন্টারের কাজ থামাচ্ছে।',
    bodyEn:
      "Nvidia's stock closed Thursday down 5.5% at $125.57, erasing almost all gains since Jensen Huang returned as CEO on 23 November. A delayed quarterly filing laid out fresh risks, including possible fines tied to export rules. Neocloud partner Nscale said it will pause work on a major West Virginia data centre while it sorts out financing.",
    bodyBl:
      'Nvidia er share Brihospotibar 5.5% pore $125.57 e bondho hoyeche — Jensen Huang 23 November CEO hisebe ferar por theke laver pray purotai muche geche. Derite dewa troimasik file e notun jhunkir kotha bola hoyeche, jar moddhe roptani niyom bhangar jorimanao ache. Cloud ongshidar Nscale boleche, orthayon thik na howa porjonto West Virginia r boro data centre er kaj thamacche.',
    whyBn: 'চিপের চাহিদা নয়, আইন আর তদন্তের খবরই এখন এনভিডিয়ার শেয়ার নাড়াচ্ছে।',
    whyEn: "It is legal and investigation news, not chip demand, that is moving Nvidia's shares now.",
  },
  {
    slug: 'runlayer-90m',
    date: '2026-12-10',
    category: 'Technology',
    source: 'TechCrunch',
    url: 'https://techcrunch.com/2026/12/10/runlayer-nabs-90m-from-iconiq-satya-nadella-and-mustafa-suleyman/',
    verified: true,
    titleBn: 'Runlayer পেল $৯০ মিলিয়ন — সত্য নাদেলা আর মুস্তাফা সুলেমানও বিনিয়োগকারী',
    titleEn: 'Runlayer raises $90M — with Satya Nadella and Mustafa Suleyman investing',
    titleBl: 'Runlayer pelo $90 million — Satya Nadella ar Mustafa Suleyman o biniyogkari',
    bodyBn:
      'এন্টারপ্রাইজ এআই এজেন্ট সুরক্ষার স্টার্টআপ Runlayer $৯০ মিলিয়ন সিরিজ B তুলেছে, মূল্যায়ন $৮৫০ মিলিয়ন। ICONIQ নেতৃত্ব দিয়েছে; মাইক্রোসফটের CEO সত্য নাদেলা, AI প্রধান মুস্তাফা সুলেমান আর সাবেক LinkedIn CEO জেফ ওয়াইনার নিজের টাকায় বিনিয়োগ করেছেন। এক সপ্তাহের কম সময়ে রাউন্ডটি হয়েছে, আর এক বছরে মোট অর্থায়ন $১৩২ মিলিয়ন হলো।',
    bodyEn:
      'Enterprise AI agent security startup Runlayer has raised a $90 million Series B at an $850 million valuation. ICONIQ led the round; Microsoft CEO Satya Nadella, AI chief Mustafa Suleyman and former LinkedIn CEO Jeff Weiner invested their own money. The round came together in under a week, taking total funding to $132 million in a year.',
    bodyBl:
      'Enterprise AI agent surokkhar startup Runlayer $90 million Series B tuleche, mulyayon $850 million. ICONIQ netritto diyeche; Microsoft er CEO Satya Nadella, AI prodhan Mustafa Suleyman ar sabek LinkedIn CEO Jeff Weiner nijer takay biniyog korechen. Ek soptaher kom somoye round ti hoyeche, ar ek bochore mot orthayon $132 million holo.',
    whyBn: 'এজেন্টরা কাজ করলে তাদের নিয়ন্ত্রণও লাগবে — এই বাজারে বড় নামগুলো টাকা ঢালছে।',
    whyEn: 'When agents do the work, they need controls too — and big names are putting money into that market.',
  },
  {
    slug: 'instinct-google-messages',
    date: '2026-12-10',
    category: 'Internet',
    source: 'TechCrunch',
    url: 'https://techcrunch.com/2026/12/10/instinct-brings-its-ai-agent-to-google-messages-with-rcs-support/',
    verified: true,
    titleBn: 'Instinct এআই সহকারী এখন গুগল মেসেজেসে, RCS সাপোর্টসহ',
    titleEn: 'Instinct AI assistant comes to Google Messages with RCS support',
    titleBl: 'Instinct AI sahokari ekhon Google Messages e, RCS support soho',
    bodyBn:
      'আলোচিত এআই সহকারী Instinct গুগলের মেসেজেস অ্যাপে আসছে, RCS সাপোর্টসহ। iMessage, অন্যান্য মেসেজিং অ্যাপ আর ইমেইলে আগে থেকেই ছিল; এখন যুক্তরাষ্ট্রের ব্যবহারকারীরা অ্যান্ড্রয়েডের ডিফল্ট টেক্সটিং অ্যাপে Instinct-কে মেসেজ করতে পারবেন। বিশ্বজুড়ে চালু শিগগিরই আসবে বলে জানানো হয়েছে।',
    bodyEn:
      "The buzzy AI assistant Instinct is coming to Google's Messages app with RCS support. It already works on iMessage, other messaging apps and email; now US users can text Instinct in Android's default texting app, with a global rollout promised soon.",
    bodyBl:
      'Alochito AI sahokari Instinct Google er Messages app e asche, RCS support soho. iMessage, onnanno messaging app ar email e age thekei chilo; ekhon Juktorashtrer beboharkarira Android er default texting app e Instinct ke message korte parben. Bishwo jure chalu shiggiri asbe bole janano hoyeche.',
    whyBn: 'এআই সহকারী এখন আর আলাদা অ্যাপে নয় — আপনার মেসেজের ভেতরেই থাকবে।',
    whyEn: 'AI assistants are moving out of separate apps and into the messages you already send.',
  },
  {
    slug: 'nvidia-scandal-business-model',
    date: '2026-12-10',
    category: 'Technology',
    source: 'Wired',
    url: 'https://www.wired.com/story/the-nvidia-scandal-is-reshaping-the-chipmakers-business-model',
    verified: true,
    breaking: true,
    titleBn: 'এনভিডিয়া কেলেঙ্কারি বদলে দিচ্ছে কোম্পানির ব্যবসার ধরন',
    titleEn: "The Nvidia scandal is reshaping the chipmaker's business model",
    titleBl: 'Nvidia kelenkari bodle dicche company r byabshar dhoron',
    bodyBn:
      'এনভিডিয়ার CEO জেনসেন হুয়াং যুক্তরাষ্ট্রের আইনপ্রণেতাদের বলেছেন — আঞ্চলিক ক্লাউড কোম্পানিকে এআই চিপ বিক্রি না করে এখন থেকে মালিকানা নিজের কাছে রাখবে কোম্পানি, যাতে চিপ চীনে পাচার ঠেকানো যায়। নতুন নিয়ম এখনই শুরু হচ্ছে Vera Rubin চিপ দিয়ে। গ্রাহককে শেষ ব্যবহারকারী জানাতে হবে আর যুক্তরাষ্ট্রের বাণিজ্য বিভাগের লাইসেন্স নিতে হবে।',
    bodyEn:
      'Nvidia CEO Jensen Huang told US lawmakers the company will keep ownership of the AI systems it supplies to regional cloud providers instead of selling them outright, to stop advanced chips being diverted to China. The change starts immediately with Vera Rubin chips. Customers would have to disclose end users and get US Commerce Department licences.',
    bodyBl:
      'Nvidia r CEO Jensen Huang Juktorashtrer aainpronetader bolechen — ancholik cloud company ke AI chip bikri na kore ekhon theke malikana nijer kache rakhbe company, jate chip China te pachar thekano jay. Notun niyom ekhoni shuru hocche Vera Rubin chip diye. Grahokke shesh beboharkari janate hobe ar Juktorashtrer banijjo bibhager license nite hobe.',
    whyBn: 'চিপ বিক্রির ব্যবসাই বদলে যাচ্ছে — এখন ভাড়া, নজরদারি আর লাইসেন্সের যুগ।',
    whyEn: 'The chip-selling business itself is changing — into an era of rentals, tracking and licences.',
  },
  {
    slug: 'nvidia-too-big-to-fail',
    date: '2026-12-10',
    category: 'Technology',
    source: 'Wired',
    url: 'https://www.wired.com/story/uncanny-valley-podcast-is-nvidia-too-big-to-fail',
    verified: true,
    titleBn: 'এনভিডিয়া কি এখন এত বড় যে ডুবতে পারবে না?',
    titleEn: 'Is Nvidia too big to fail?',
    titleBl: 'Nvidia ki ekhon eto boro je dubte parbe na?',
    bodyBn:
      'WIRED-এর Uncanny Valley পডকাস্টে প্রশ্ন উঠেছে — এনভিডিয়া কি এখন এত বড় হয়ে গেছে যে ডুবতে পারবে না? জেনসেন হুয়াং CEO হিসেবে ফেরার পরও পরিস্থিতি মসৃণ হয়নি — ত্রৈমাসিক রিপোর্ট দেরি হয়েছে, আইনপ্রণেতা আর বিনিয়োগকারীদের নজরদারি বাড়ছে। পর্বে আরও আছে — পোস্ট-কোয়ান্টাম এনক্রিপশন কেন হঠাৎ জরুরি, আর মানুষের তৈরি প্রমাণের দাবি।',
    bodyEn:
      "WIRED's Uncanny Valley podcast asks whether Nvidia has become too big to fail. Jensen Huang's return as CEO has not gone smoothly: the company delayed its quarterly financial report and faces mounting scrutiny from lawmakers and investors. The episode also covers why post-quantum encryption is suddenly a top priority and the push to prove humans made the work.",
    bodyBl:
      'WIRED er Uncanny Valley podcast e proshno utheche — Nvidia ki ekhon eto boro hoye geche je dubte parbe na? Jensen Huang CEO hisebe ferar poro poristhiti mosrin hoyni — troimasik report deri hoyeche, aainproneta ar biniyogkarider nojordari barche. Porbe aro ache — post-quantum encryption keno hothat joruri, ar manusher toiri promaner dabi.',
    whyBn: 'এক কোম্পানির ওপর পুরো এআই জগৎ দাঁড়িয়ে — তার ঝুঁকি এখন সবার ঝুঁকি।',
    whyEn: "The whole AI world stands on one company — its risks are now everyone's risks.",
  },
  {
    slug: 'nemesiis-windows-flaw',
    date: '2026-12-10',
    category: 'Computer',
    source: 'Censys',
    url: 'https://censys.com/blog/nemesiis-cve-2026-142748-technical-analysis',
    verified: true,
    breaking: true,
    titleBn: 'NemesIIS — উইন্ডোজের মারাত্মক ত্রুটিতে হাজারো সার্ভারে হামলা',
    titleEn: 'NemesIIS — a critical Windows flaw under mass exploitation',
    titleBl: 'NemesIIS — Windows er marattok trutite hajaro server e hamla',
    bodyBn:
      'মাইক্রোসফটের IIS ASP.NET-এ মারাত্মক ত্রুটি NemesIIS (CVE-2026-142748, মাত্রা ৯.৮/১০) নিয়ে ব্যাপক হামলা চলছে। মাইক্রোসফট ৮ ডিসেম্বর প্যাচ দিয়েছিল, কিন্তু কয়েক ঘণ্টার মধ্যে হামলা শুরু হয় — ১০ ডিসেম্বর দুপুর পর্যন্ত Huntress-এর হিসাবে ২,৭২৪টি সংস্থার ৩,০০০-এর বেশি সার্ভার আক্রান্ত। একটি ওয়েব অনুরোধেই কোড চালানো যায়; চুরি হওয়া ক্লাউড পাসওয়ার্ড, ব্যাকডোর আর র‍্যানসমওয়্যারের খবর আছে। ৮ ডিসেম্বর প্যাচ না দেওয়া সার্ভার আক্রান্ত ধরে নিতে বলছেন বিশেষজ্ঞরা।',
    bodyEn:
      'A critical flaw in Microsoft IIS ASP.NET, dubbed NemesIIS (CVE-2026-142748, severity 9.8/10), is under mass exploitation. Microsoft patched it on 8 December, but attacks began within hours — by midday on 10 December, Huntress counted more than 3,000 servers across 2,724 organisations hit. A single web request can run code; attackers steal cloud credentials, plant backdoors and install ransomware. Experts warn any server not patched on 8 December should be treated as compromised.',
    bodyBl:
      'Microsoft er IIS ASP.NET e marattok truti NemesIIS (CVE-2026-142748, matra 9.8/10) niye byapok hamla cholche. Microsoft 8 December patch diyechilo, kintu koyek ghontar moddhe hamla shuru hoy — 10 December dupur porjonto Huntress er hisabe 2,724 ti songsthar 3,000 er beshi server akranto. Ekti web onurodhei code chalano jay; churi howa cloud password, backdoor ar ransomware er khobor ache. 8 December patch na dewa server akranto dhore nite bolchen biseshoggora.',
    whyBn: 'প্যাচ দিলেই হবে না — চুরি হওয়া চাবি বদলাতে হবে, নইলে হামলাকারী ফিরে আসবে।',
    whyEn: 'Patching alone is not enough — stolen keys must be rotated, or attackers will come back.',
  },
  {
    slug: 'amazon-mobile-alexa-2027',
    date: '2026-12-10',
    category: 'Future Tech',
    source: 'Android Authority',
    url: 'https://mobile.androidauthority.com/amazon-alexa-mobile-devices-2027-3745215/',
    verified: true,
    titleBn: 'অ্যামাজন ২০২৭ সালে আনছে পকেটের এআই গ্যাজেট — অ্যালেক্সা এবার ঘরের বাইরে',
    titleEn: 'Amazon plans pocket AI gadgets for 2027 — Alexa heads outside the home',
    titleBl: 'Amazon 2027 sale anche poketer AI gadget — Alexa ebar ghorer baire',
    bodyBn:
      'অ্যামাজন ২০২৭ সালে মোবাইল এআই গ্যাজেট আনবে — ডিভাইস প্রধান পানোস পানাই ব্লুমবার্গের পডকাস্টে জানিয়েছেন। স্মার্টফোনের কথা নিশ্চিত করেননি, তবে স্মার্ট চশমা নিয়ে বেশি খোলামেলা ছিলেন; বাড়ির রোবট নিয়েও ভাবছে কোম্পানি। নতুন ডিভাইসগুলো অ্যামাজনের Leo স্যাটেলাইট নেটওয়ার্কে সরাসরি যুক্ত হতে পারে।',
    bodyEn:
      "Amazon will move into mobile AI gadgets in 2027, devices chief Panos Panay told Bloomberg's Power On podcast. He stopped short of confirming a smartphone but was more open on smart glasses, and Amazon is also exploring home robots. Future devices could connect directly via Amazon's Leo satellite network.",
    bodyBl:
      'Amazon 2027 sale mobile AI gadget anbe — device prodhan Panos Panay Bloomberg er podcast e janiyechen. Smartphone er kotha nishchito korenni, tobe smart choshma niye beshi kholamela chilen; barir robot niyeo bhabche company. Notun device gulo Amazon er Leo satellite network e sorasori jukto hote pare.',
    whyBn: 'অ্যালেক্সা এতদিন ঘরে ছিল — এবার পকেটে এসে সারাদিনের সঙ্গী হতে চায়।',
    whyEn: 'Alexa lived at home until now — next it wants to ride in your pocket all day.',
  },
  {
    slug: 'gemini-notebook-93',
    date: '2026-12-10',
    category: 'Technology',
    source: 'Google',
    url: 'https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/',
    verified: true,
    titleBn: 'জেমিনি নোটবুকে Gemini 4 — বানানো উত্তর ৯৩% কমার দাবি',
    titleEn: 'Gemini Notebook gets Gemini 4 — a claim of 93% fewer hallucinations',
    titleBl: 'Gemini Notebook e Gemini 4 — banano uttor 93% komar dabi',
    bodyBn:
      'গুগল Gemini Notebook-কে Gemini 4 মডেলে উন্নত করেছে — কোম্পানির নিজের NotebookBench পরীক্ষায় মোট বানানো উত্তর ৯৩% কমেছে, উদ্ধৃতির নির্ভুলতা বেড়েছে ২১%, আর জটিল প্রশ্নের উত্তর ৩৩% দ্রুত হয়। ওয়েব সার্চ পুরো বন্ধ করার সুইচও এসেছে। তবে সংখ্যাগুলো গুগলের নিজের পরীক্ষার — স্বাধীন যাচাই হয়নি। আপাতত শুধু Google AI গ্রাহকদের জন্য।',
    bodyEn:
      "Google has upgraded Gemini Notebook to Gemini 4 models. In Google's own NotebookBench tests, total hallucinations fell 93%, citation accuracy improved 21%, and complex queries finished 33% faster. A toggle now lets you switch web search off entirely. But the numbers are Google's own internal results, with no independent verification. For Google AI subscribers for now.",
    bodyBl:
      'Google Gemini Notebook ke Gemini 4 model e unnoto koreche — company r nijer NotebookBench porikkhay mot banano uttor 93% komeche, uddhritir nirbhulota bereche 21%, ar jotil proshner uttor 33% druto hoy. Web search puro bondho korar switch o eseche. Tobe sonkhagulo Google er nijer porikkhar — swadhin jachai hoyni. Apatoto shudhu Google AI grahokder jonno.',
    whyBn: 'নিজের ফাইল নিয়ে প্রশ্নের উত্তরে ভুল কমলে গবেষণার কাজে আস্থা বাড়বে — তবে দাবি যাচাই করে দেখা দরকার।',
    whyEn: 'Fewer invented answers would build trust for research work — but the claim still needs independent checking.',
  },
  {
    slug: 'galaxy-s27-128gb',
    date: '2026-12-11',
    category: 'Phone',
    source: 'GSMArena',
    url: 'https://www.gsmarena.com/galaxy_s27_may_bring_back_a_128gb_storage_option-news-75846.php',
    verified: true,
    titleBn: 'Galaxy S27-এ কি ১২৮GB ফিরছে? টিপস্টার বলছেন না',
    titleEn: 'Will the Galaxy S27 bring back 128GB? A tipster says no',
    titleBl: 'Galaxy S27 e ki 128GB firche? Tipster bolchen na',
    bodyBn:
      'স্যামসাং Galaxy S27 লাইনআপ ঘোষণার কয়েক সপ্তাহ দূরে, আর আমদানি ডেটায় ইঙ্গিত ছিল বেস মডেলে ১২৮GB ফিরতে পারে। কিন্তু টিপস্টার Ice Universe বলছেন, ১২৮GB স্যামসাংয়ের ব্যাপক উৎপাদন পরিকল্পনায় নেই — তাই বেস S27 S26-এর মতো ২৫৬GB থেকেই শুরু হবে বলে ধারণা। ইউরোপে ২৫৬GB S27 ও S27+ S26-এর চেয়ে €৫০ বেশি দামি হতে পারে।',
    bodyEn:
      "Samsung's Galaxy S27 lineup is weeks away from announcement, and an import-database entry hinted the base model could return to 128GB storage. But tipster Ice Universe says 128GB is not in Samsung's mass-production plans, so the base S27 is still expected to start at 256GB like the S26. The 256GB S27 and S27+ may also cost €50 more than their S26 counterparts in Europe.",
    bodyBl:
      'Samsung Galaxy S27 lineup ghoshonar koyek soptaho dure, ar amdani data te ingit chilo base model e 128GB firte pare. Kintu tipster Ice Universe bolchen, 128GB Samsung er byapok utpadon porikolponay nei — tai base S27 S26 er moto 256GB thekei shuru hobe bole dharona. Europe e 256GB S27 o S27+ S26 er cheye €50 beshi dami hote pare.',
    whyBn: 'স্টোরেজ কমলে দাম কমত — কিন্তু মনে হচ্ছে স্যামসাং সেই পথে যাচ্ছে না।',
    whyEn: 'Less storage could have meant a lower price — but Samsung looks unlikely to take that path.',
  },
  {
    slug: 'xiaomi-18-pro-india',
    date: '2026-12-10',
    category: 'Phone',
    source: 'GSMArena',
    url: 'https://www.gsmarena.com/xiaomi_18_pro_india_launch_date-news-75845.php',
    verified: true,
    titleBn: 'Xiaomi 18 Pro ভারতে আসছে ৭ জানুয়ারি ২০২৭',
    titleEn: 'Xiaomi 18 Pro comes to India on 7 January 2027',
    titleBl: 'Xiaomi 18 Pro Bharote asche 7 January 2027',
    bodyBn:
      'শাওমি জানিয়েছে, Xiaomi 18 Pro ভারতে আসবে ২০২৭ সালের ৭ জানুয়ারি — একই দিনে iQOO 16 ও 16s-ও আসছে। সাদা, ভেলভেট রেড ও কসমিক ব্লু রঙে আসবে, স্পেসিফিকেশন গ্লোবাল মডেলের মতোই: ২০০ মেগাপিক্সেল মেইন + ২০০ মেগাপিক্সেল পেরিস্কোপ টেলিফটো + ৫০ মেগাপিক্সেল আল্ট্রাওয়াইড ক্যামেরা, আর ৫০ মেগাপিক্সেল সেলফি ক্যামেরা। দাম এখনো জানানো হয়নি।',
    bodyEn:
      'Xiaomi has announced the Xiaomi 18 Pro will debut in India on 7 January 2027 — the same day iQOO launches the iQOO 16 and 16s there. It will come in White, Velvet Red and Cosmic Blue, with specs matching the global model: a 200MP main camera plus a 200MP periscope telephoto and a 50MP ultrawide, plus a 50MP selfie camera. No pricing yet.',
    bodyBl:
      'Xiaomi janiyeche, Xiaomi 18 Pro Bharote asbe 2027 saler 7 January — eki dine iQOO 16 o 16s o asche. Sada, Velvet Red o Cosmic Blue ronge asbe, specification global model er motoi: 200 megapixel main + 200 megapixel periscope telephoto + 50 megapixel ultrawide camera, ar 50 megapixel selfie camera. Dam ekhono janano hoyni.',
    whyBn: 'ভারতে ফোনটির দাম জানা গেলে বাংলাদেশের বাজারের জন্যও আন্দাজ পাওয়া যাবে।',
    whyEn: 'Once the India price is known, it will hint at what the phone may cost in Bangladesh too.',
  },
  {
    slug: 'oppo-pocket',
    date: '2026-12-10',
    category: 'Technology',
    source: 'GSMArena',
    url: 'https://www.gsmarena.com/oppo_pocket_key_specs_revealed_-news-75848.php',
    verified: true,
    titleBn: 'Oppo Pocket আসছে — ১ ইঞ্চি সেন্সর আর ১৭-স্টপ ডায়নামিক রেঞ্জের গিম্বল ক্যামেরা',
    titleEn: 'Oppo Pocket is coming — a gimbal camera with a 1-inch sensor and 17-stop dynamic range',
    titleBl: 'Oppo Pocket asche — 1 inch sensor ar 17-stop dynamic range er gimbal camera',
    bodyBn:
      'অপো গিম্বল ক্যামেরার বাজারে ঢুকছে Oppo Pocket নিয়ে (কোডনাম Fuyao)। প্রধান পণ্য কর্মকর্তা পিট লাউ জানিয়েছেন — দুটি লেন্স, ১ ইঞ্চি সেন্সর, ‘অতি বড় অ্যাপারচার’ আর ১৭-স্টপ ডায়নামিক রেঞ্জ। এই মাসেই আসার কথা, আর Hasselblad ব্র্যান্ডিং থাকবে বলে ধারণা।',
    bodyEn:
      'Oppo is entering the gimbal camera market with the Oppo Pocket (codenamed Fuyao). Chief product officer Pete Lau confirmed its key specs: a dual-lens system with a 1-inch sensor, an "ultra-large aperture" and 17-stop dynamic range. It is expected to launch this month with Hasselblad branding.',
    bodyBl:
      'Oppo gimbal camera r bajare dhukche Oppo Pocket niye (codename Fuyao). Prodhan ponno kormokorta Pete Lau janiyechen — duti lens, 1 inch sensor, oti boro aperture ar 17-stop dynamic range. Ei mashei ashar kotha, ar Hasselblad branding thakbe bole dharona.',
    whyBn: 'ফোনের ক্যামেরা নয়, হাতে ধরা গিম্বল ক্যামেরায় বড় সেন্সর — ভিডিও বানানোর মানুষের জন্য খবর।',
    whyEn: 'A big sensor in a handheld gimbal camera, not a phone — news for people who make videos.',
  },
  {
    slug: 'whatsapp-scheduled-status',
    date: '2026-12-10',
    category: 'Internet',
    source: 'GSMArena',
    url: 'https://www.gsmarena.com/whatsapp_scheduled_status_update_feature_development-news-75844.php',
    verified: true,
    titleBn: 'WhatsApp-এ আসছে সময় ঠিক করে স্ট্যাটাস দেওয়ার সুবিধা',
    titleEn: 'WhatsApp is testing scheduled status updates',
    titleBl: 'WhatsApp e asche somoy thik kore status dewar subidha',
    bodyBn:
      'WhatsApp স্ট্যাটাস আপডেট সময় ঠিক করে দেওয়ার ফিচার পরীক্ষা করছে — WABetaInfo অ্যান্ড্রয়েডের বেটা ২.২৬.৪৯.৩ সংস্করণে দেখেছে। ফিচারটি এখনো তৈরি হচ্ছে, বেটা ব্যবহারকারীদের কাছেও আসেনি — তাই সবার কাছে পৌঁছাতে কয়েক মাস লাগতে পারে।',
    bodyEn:
      'WhatsApp is testing a feature that lets users schedule status updates, spotted by WABetaInfo in beta version 2.26.49.3 of WhatsApp for Android. The feature is still under development and unavailable even to beta users, so a public rollout is still a few months away.',
    bodyBl:
      'WhatsApp status update somoy thik kore dewar feature porikkha korche — WABetaInfo Android er beta 2.26.49.3 songskorone dekheche. Feature ti ekhono toiri hocche, beta beboharkarider kacheo aseni — tai sobar kache pouchate koyek mash lagte pare.',
    whyBn: 'দোকান আর ব্যবসার স্ট্যাটাস এখন আগে থেকে ঠিক করে রাখা যাবে — সময়মতো নিজে থেকেই যাবে।',
    whyEn: 'Shop and business statuses can be set up in advance — and go out on time by themselves.',
  },
  {
    slug: 'hp-zen-6-summer-2027',
    date: '2026-12-10',
    category: 'Computer',
    source: 'TechSpot',
    url: 'https://www.techspot.com/news/114917-hp-confirms-laptops-featuring-amd-zen-6-mobile.html',
    verified: true,
    titleBn: 'HP নিশ্চিত করলো — নতুন AMD প্রসেসরের ল্যাপটপ আসছে ২০২৭ সালের গ্রীষ্মে',
    titleEn: 'HP confirms laptops with next-gen AMD processors arrive by summer 2027',
    titleBl: 'HP nishchito korlo — notun AMD processor er laptop asche 2027 saler grishshe',
    bodyBn:
      'HP জানিয়েছে, EliteBook X G3a ল্যাপটপে ‘পরবর্তী প্রজন্মের AMD প্রসেসর’ থাকবে, আর ২০২৭ সালের গ্রীষ্মের মধ্যে আসবে — AMD-এর Zen 6 মোবাইল চিপের (কোডনাম Medusa Point) প্রথম নির্দিষ্ট সময়সীমা। তবে HP ‘Zen 6’ বা ‘Medusa Point’ নাম বলেনি — এই নামগুলো সংবাদমাধ্যমের ব্যাখ্যা। একই সঙ্গে Intel Nova Lake প্রসেসর আর ৭০ TOPS NPU-সহ EliteBook X G3i-এর কথাও জানিয়েছে HP।',
    bodyEn:
      'HP has confirmed its EliteBook X G3a will launch with a "next-generation AMD processor" by summer 2027, giving AMD\'s Zen 6 mobile chips (codenamed Medusa Point) their first firm timeline. But HP never said "Zen 6" or "Medusa Point" — those labels are the press\'s reading. HP also confirmed the EliteBook X G3i with an Intel Nova Lake processor and a 70 TOPS NPU.',
    bodyBl:
      'HP janiyeche, EliteBook X G3a laptop e poroborti projonmer AMD processor thakbe, ar 2027 saler grissher moddhe asbe — AMD er Zen 6 mobile chiper (codename Medusa Point) prothom nirdishto somoyseema. Tobe HP Zen 6 ba Medusa Point nam boleni — ei namgulo songbadmadhyomer byakhya. Eki songe Intel Nova Lake processor ar 70 TOPS NPU soho EliteBook X G3i er kothao janiyeche HP.',
    whyBn: 'নতুন ল্যাপটপ কেনার পরিকল্পনা থাকলে অপেক্ষা করুন — ২০২৭ সালের গ্রীষ্মে নতুন প্রজন্ম আসছে।',
    whyEn: 'If you plan to buy a new laptop, wait — the new generation arrives in summer 2027.',
  },
  {
    slug: 'rapidus-nvidia-digital-twin',
    date: '2026-12-10',
    category: 'Computer',
    source: 'Crypto Briefing',
    url: 'https://cryptobriefing.com/rapidus-nvidia-digital-twin-challenge-tsmc/',
    verified: true,
    titleBn: 'Rapidus আর Nvidia জোট বাঁধছে — TSMC-কে টেক্কা দিতে গতির বাজি',
    titleEn: 'Rapidus teams with Nvidia — betting on speed to challenge TSMC',
    titleBl: 'Rapidus ar Nvidia jote bandhche — TSMC ke tekka dite gotir baji',
    bodyBn:
      'জাপানের সরকার-সমর্থিত ফাউন্ড্রি স্টার্টআপ Rapidus এনভিডিয়ার সঙ্গে জোট বেঁধে নিজের কারখানার ডিজিটাল কপি (ডিজিটাল টুইন) বানাচ্ছে — লক্ষ্য, TSMC-এর চেয়ে তিন-চার গুণ দ্রুত চিপ বাজারে আনা। Rapidus DREAM নামের এই প্রকল্প ৯ ডিসেম্বর Semicon Japan-এ ঘোষণা হয়েছে, আর এনভিডিয়া মার্চ থেকে এতে কাজ করছে। তবে ২nm-এ কাজ করা SRAM বানাতে এখনো হিমশিম খাচ্ছে কোম্পানি; জটিল ডিজাইনের উৎপাদন ২০২৮ বা তার পরে পিছিয়েছে।',
    bodyEn:
      'Japan-backed foundry startup Rapidus is teaming up with Nvidia to build a digital twin of its factories, aiming to bring chips to market three to four times faster than TSMC. The project, called Rapidus DREAM, was unveiled on 9 December at Semicon Japan, and Nvidia has worked on it since March. But Rapidus is still struggling to produce working SRAM on its 2nm node, and production of complex designs has slipped to 2028 or later.',
    bodyBl:
      'Japan er sorkar-somorthito foundry startup Rapidus Nvidia r songe jote bendhe nijer karkhanar digital copy (digital twin) banacche — lokkho, TSMC er cheye tin-char gun druto chip bajare ana. Rapidus DREAM namer ei prokolpo 9 December Semicon Japan e ghoshona hoyeche, ar Nvidia March theke ete kaj korche. Tobe 2nm e kaj kora SRAM banate ekhono himshim khacche company; jotil design er utpadon 2028 ba tar pore pichiyeche.',
    whyBn: 'চিপ বানানোয় পরিমাণ নয়, গতি — এই বাজি ধরলে সরবরাহের নতুন পথ খুলতে পারে।',
    whyEn: 'In chipmaking, speed rather than volume — if the bet pays off, it could open new supply routes.',
  },
  {
    slug: 'android-17-qpr3-beta-5-1',
    date: '2026-12-10',
    category: 'Phone',
    source: '9to5Google',
    url: 'https://9to5google.com/2026/12/10/android-17-qpr3-beta-5-1-pixel/',
    verified: true,
    titleBn: 'Pixel-এ Android 17 QPR3 Beta 5.1 আসছে — স্থিতিশীলতার প্যাচ',
    titleEn: 'Android 17 QPR3 Beta 5.1 rolls out to Pixel — a stability patch',
    titleBl: 'Pixel e Android 17 QPR3 Beta 5.1 asche — sthitishilotar patch',
    bodyBn:
      'গুগল Pixel ডিভাইসে Android 17 QPR3 Beta 5.1 (বিল্ড DP11.261109.008.A1) পাঠাচ্ছে — ডিসেম্বরের শুরুতে আসা সংস্করণের পরের প্যাচ আপডেট। গুগল শুধু বলেছে, এতে ‘সাধারণ স্থিতিশীলতার সমাধান’ আছে। Pixel 6a থেকে Pixel 11 Pro Fold, Pixel Tablet আর এমুলেটরের জন্য সিস্টেম ইমেজ আছে।',
    bodyEn:
      'Google is rolling out Android 17 QPR3 Beta 5.1 (build DP11.261109.008.A1) to Pixel devices as a patch update, following the last release at the start of December. Google says only that it "contains general stability fixes to improve the overall performance." System images cover Pixel 6a through Pixel 11 Pro Fold, plus the Pixel Tablet and emulator.',
    bodyBl:
      'Google Pixel device e Android 17 QPR3 Beta 5.1 (build DP11.261109.008.A1) pathacche — December er shurute asha songskoroner porer patch update. Google shudhu boleche, ete sadharon sthitishilotar somadhan ache. Pixel 6a theke Pixel 11 Pro Fold, Pixel Tablet ar emulator er jonno system image ache.',
    whyBn: 'বেটা ব্যবহারকারীদের জন্য ছোট প্যাচ — বড় ফিচার নয়, তবে ফোন স্থিতিশীল রাখবে।',
    whyEn: 'A small patch for beta users — no big features, but it keeps the phone stable.',
  },
  {
    slug: 'pixel-launcher-search-bar',
    date: '2026-12-10',
    category: 'Phone',
    source: '9to5Google',
    url: 'https://9to5google.com/2026/12/10/pixel-google-search-bar/',
    verified: true,
    titleBn: 'Pixel লঞ্চারের সার্চ বারে নতুন সাজ — গোলাকার বাক্স এলো',
    titleEn: 'Pixel Launcher search bar gets a new look — a pill-shaped container arrives',
    titleBl: 'Pixel launcher er search bar e notun saj — golakar baksho elo',
    bodyBn:
      'গুগল অ্যাপ Pixel হোম স্ক্রিনের পুরোনো ‘Ask Google’ সার্চ বার বদলে গোলাকার বাক্সে এনেছে — অন্যান্য গুগল সার্চের মতো দেখতে। প্লাস মেনু, ভয়েস ইনপুট আর Google Lens অপরিবর্তিত আছে; আগের ও ট্রেন্ডিং সার্চও আগের মতোই দেখায়। এখনো শুধু গুগল অ্যাপের বেটায় আসছে, সব Pixel-এ বা অন্য ফোনে নয়।',
    bodyEn:
      'The Google app has replaced the old containerless "Ask Google" search bar on Pixel home screens with a pill-shaped container matching other Google search surfaces. The plus menu, voice input and Google Lens visual search are unchanged, and past and trending searches still show without containers. It is appearing in the Google app beta channel, not yet widely rolled out.',
    bodyBl:
      'Google app Pixel home screen er purono Ask Google search bar bodle golakar bakshe eneche — onnanno Google search er moto dekhte. Plus menu, voice input ar Google Lens oporibortito ache; ager o trending search o ager motoi dekhay. Ekhono shudhu Google app er beta e asche, sob Pixel e ba onno phone e noy.',
    whyBn: 'ছোট বদল, কিন্তু প্রতিদিন চোখে পড়ে — Pixel-এর সাজ ধীরে ধীরে একরকম হচ্ছে।',
    whyEn: 'A small change, but one you see every day — Pixel\'s look is slowly becoming consistent.',
  },
  {
    slug: 'android-18-qi-chargers',
    date: '2026-12-10',
    category: 'Phone',
    source: 'Android Authority',
    url: 'https://mobile.androidauthority.com/android-18-beta-1-revoked-qi-wireless-chargers-apk-teardown-3745236/',
    verified: true,
    titleBn: 'Android 18 বেটায় নকল চার্জারের তালিকা — Pixel-এ ধীর চার্জ হতে পারে',
    titleEn: 'Android 18 beta lists revoked Qi chargers — Pixel charging could slow down',
    titleBl: 'Android 18 beta e nokol charger er talika — Pixel e dhir charge hote pare',
    bodyBn:
      'Android 18 Beta 1-এ Wireless Power Consortium-এর বাতিল করা ১৯২টি Qi চার্জারের তালিকা পাওয়া গেছে। চালু হলে Pixel 11 Pro XL-এ বাতিল চার্জারে গতি ২৫W থেকে ৭.৫W-এ নেমে যাবে, আর Pixel 9 Pro XL-এ ১৫W থেকে প্রায় ৫W-এ। তবে এখনো ডিফল্টে বন্ধ আছে, আর কোড অসম্পূর্ণ — ফিচারটি নাও আসতে পারে।',
    bodyEn:
      "Code in Android 18 Beta 1 carries the Wireless Power Consortium's list of 192 revoked Qi chargers. If switched on, Pixel 11 Pro XL charging would drop from 25W to 7.5W on listed chargers, and Pixel 9 Pro XL from 15W to about 5W. The check is disabled by default and the code is unfinished, so the feature may never ship.",
    bodyBl:
      'Android 18 Beta 1 e Wireless Power Consortium er batil kora 192 ta Qi charger er talika pawa geche. Chalu hole Pixel 11 Pro XL e batil charger e goti 25W theke 7.5W e neme jabe, ar Pixel 9 Pro XL e 15W theke pray 5W e. Tobe ekhono default e bondho ache, ar code osompurno — feature ti nao ashte pare.',
    whyBn: 'সস্তা নকল চার্জারে ফোন ধীরে চার্জ হতে পারে — আসল Qi সার্টিফায়েড চার্জার কিনুন।',
    whyEn: 'Cheap fake chargers may soon charge your phone slowly — buy a genuine Qi-certified charger.',
  },
  {
    slug: 'synthid-detector-c2pa',
    date: '2026-12-11',
    category: 'Technology',
    source: 'Android Authority',
    url: 'https://mobile.androidauthority.com/google-synthid-detector-c2pa-update-3745435/',
    verified: true,
    titleBn: 'গুগলের SynthID Detector এখন ছবির উৎসও দেখাবে — C2PA যাচাই যুক্ত হলো',
    titleEn: "Google's SynthID Detector now shows where pictures came from — C2PA checks added",
    titleBl: 'Google er SynthID Detector ekhon chobir utsow dekhabe — C2PA jachai jukto holo',
    bodyBn:
      'গুগল SynthID Detector আপডেট করেছে — এখন ছবি, ভিডিও আর অডিও আপলোড করলে C2PA Content Credentials যাচাই করে, অর্থাৎ ফাইলটি কোথা থেকে এসেছে, কীভাবে বানানো হয়েছে আর কীভাবে সাজানো হয়েছে। অদৃশ্য SynthID ওয়াটারমার্কের পাশাপাশি এখন এই তথ্যও মিলবে। HeyGen নতুন SynthID অংশীদার হয়েছে, আর ছবির জন্য Verify AI API সবার জন্য খুলে দেওয়া হয়েছে।',
    bodyEn:
      'Google updated SynthID Detector so it now checks uploaded images, video and audio for C2PA Content Credentials — records showing where a file came from, how it was made and how it was edited — in addition to invisible SynthID watermarks. Google also added HeyGen as a new SynthID partner and made its Verify AI API generally available for images.',
    bodyBl:
      'Google SynthID Detector update koreche — ekhon chobi, video ar audio upload korle C2PA Content Credentials jachai kore, orthat file ti kotha theke eseche, kibhabe banano hoyeche ar kibhabe sajano hoyeche. Odrishsho SynthID watermark er pashapashi ekhon ei tottho o milbe. HeyGen notun SynthID ongshidar hoyeche, ar chobir jonno Verify AI API sobar jonno khule dewa hoyeche.',
    whyBn: 'এআই ছবি আর আসল ছবির পার্থক্য এখন যাচাই করা যাবে — ভুয়া ছবি ধরা সহজ হবে।',
    whyEn: 'AI images and real photos can now be told apart — catching fakes gets easier.',
  },
  {
    slug: 'fitbit-air-december-update',
    date: '2026-12-10',
    category: 'Technology',
    source: 'Android Authority',
    url: 'https://mobile.androidauthority.com/fitbit-air-update-12-new-sports-better-accuracy-3745411/',
    verified: true,
    titleBn: 'Fitbit Air-এ ১২টি নতুন খেলা — ক্রিকেট, ফুটবল আর সাঁতারে হার্ট রেট',
    titleEn: 'Fitbit Air gains 12 more sports — cricket, football and swim heart rate',
    titleBl: 'Fitbit Air e 12 ta notun khela — cricket, football ar santare heart rate',
    bodyBn:
      'গুগল Fitbit Air-এর ডিসেম্বর আপডেট পাঠাচ্ছে — ব্যাডমিন্টন, বেসবল, বাস্কেটবল, বক্সিং, ক্রিকেট, ফিল্ড হকি, আমেরিকান ফুটবল, মাউন্টেন বাইকিং, প্যাডেল, পিকলবল, রাগবি আর সকারসহ ১২টি নতুন খেলার ট্র্যাকিং। সাঁতারের সময় হার্ট রেটও এখন মাপা যাবে, আর ক্যালোরি ও স্টেপ গোনার নির্ভুলতাও বেড়েছে। Google Health অ্যাপে ধাপে ধাপে আসছে।',
    bodyEn:
      'Google is rolling out a December update for Fitbit Air, adding tracking for 12 more sports, including badminton, baseball, basketball, boxing, cricket, field hockey, American football, mountain biking, padel, pickleball, rugby and soccer. Swimmers now get heart-rate tracking, and calorie and step-count accuracy have improved. It is rolling out in stages through the Google Health app.',
    bodyBl:
      'Google Fitbit Air er December update pathacche — badminton, baseball, basketball, boxing, cricket, field hockey, American football, mountain biking, padel, pickleball, rugby ar soccer soho 12 ta notun khelar tracking. Santarer somoy heart rate o ekhon mapa jabe, ar calorie o step gonar nirbhulotao bereche. Google Health app e dhape dhape asche.',
    whyBn: 'ক্রিকেট এখন আলাদা ওয়ার্কআউট হিসেবে গোনা যাবে — বাংলাদেশের খেলোয়াড়দের জন্য সরাসরি কাজের খবর।',
    whyEn: 'Cricket now counts as its own workout — directly useful news for players in Bangladesh.',
  },
  {
    slug: 'nvidia-b300-black-market',
    date: '2026-12-10',
    category: 'Technology',
    source: 'The Edge Singapore',
    url: 'https://www.theedgesingapore.com/news/tech/nvidia-chip-prices-jump-30-china-black-market-after-us-curbs',
    verified: true,
    titleBn: 'চীনে এনভিডিয়া B300-এর কালোবাজারি দাম ৩০% বেড়ে $২.৭ মিলিয়ন',
    titleEn: "Nvidia B300 black-market prices in China jump 30% to $2.7 million",
    titleBl: 'China te Nvidia B300 er kalobazari dam 30% bere $2.7 million',
    bodyBn:
      'যুক্তরাষ্ট্রের নতুন নিয়মের পর চীনে এনভিডিয়া B300 সার্ভারের কালোবাজারি দাম বেড়ে $২.৭ মিলিয়ন হয়েছে — মে মাসের $২.১ মিলিয়ন রেকর্ডের চেয়ে প্রায় ৩০% বেশি। WeChat গ্রুপে ন্যূনতম ৩২টি করে কিনতে হয়। নভেম্বরের নিয়মে সিঙ্গাপুর, মালয়েশিয়া, থাইল্যান্ডসহ পাঁচ দেশ দিয়ে চিপ পাঠাতে লাইসেন্স লাগে। এগুলো চাওয়া দাম, সম্পন্ন বিক্রি নয়।',
    bodyEn:
      "Nvidia B300 servers were advertised at $2.7 million each on China's black market in early December — roughly 30% above the previous $2.1 million record from May. Buyers must order at least 32 units in private WeChat groups. A November US rule now requires licences to move chips through five countries, including Singapore and Malaysia. These are asking prices, not completed sales.",
    bodyBl:
      'Juktorashtrer notun niyomer por China te Nvidia B300 server er kalobazari dam bere $2.7 million hoyeche — May masher $2.1 million record er cheye pray 30% beshi. WeChat group e nyunotomo 32 ti kore kinte hoy. November er niyome Singapore, Malaysia, Thailand soho panch desh diye chip pathate license lage. Egulo chawa dam, somponno bikri noy.',
    whyBn: 'নিষেধাজ্ঞা চাহিদা কমায়নি — শুধু দাম বাড়িয়েছে আর পাচারের পথ লম্বা করেছে।',
    whyEn: 'The curbs did not cut demand — they only raised prices and lengthened the smuggling routes.',
  },
  {
    slug: 'broadcom-q4-ai-surge',
    date: '2026-12-09',
    category: 'Technology',
    source: 'SiliconANGLE',
    url: 'https://siliconangle.com/2026/12/09/its-business-as-usual-for-broadcom-as-ai-chip-sales-surge-245-driving-another-earnings-and-revenue-beat/',
    verified: true,
    titleBn: 'Broadcom-এর আয় ৯৭% বাড়লো — এআই চিপ বিক্রি ২৪৫% উর্ধ্বগতিতে',
    titleEn: "Broadcom revenue surges 97% as AI chip sales jump 245%",
    titleBl: 'Broadcom er ay 97% barlo — AI chip bikri 245% urdhogotite',
    bodyBn:
      'Broadcom রেকর্ড ত্রৈমাসিক আয় জানিয়েছে — $৩৫.৪৪ বিলিয়ন, গত বছরের চেয়ে ৯৭% বেশি। এআই চিপের আয় ২৪৫% বেড়ে $২২.৩ বিলিয়ন হয়েছে — মোট আয়ের প্রায় ৬৩%। কোম্পানি ২০২৭ অর্থবছরের এআই আয়ের পূর্বাভাস $১১৫ বিলিয়ন থেকে বাড়িয়ে $১২৫ বিলিয়ন করেছে।',
    bodyEn:
      'Broadcom reported record fiscal Q4 revenue of $35.44 billion, up 97% year on year. AI semiconductor revenue surged 245% to $22.3 billion — about 63% of total revenue. The company raised its fiscal 2027 AI revenue guidance to $125 billion from $115 billion.',
    bodyBl:
      'Broadcom record troimasik ay janiyeche — $35.44 billion, goto bochorer cheye 97% beshi. AI chiper ay 245% bere $22.3 billion hoyeche — mot ayer pray 63%. Company 2027 orthobochorer AI ayer purvabhas $115 billion theke bariye $125 billion koreche.',
    whyBn: 'এনভিডিয়ার বাইরেও এআই চিপের বাজার বিশাল — Broadcom তার প্রমাণ।',
    whyEn: 'Beyond Nvidia, the AI chip market is huge — Broadcom is the proof.',
  },
  {
    slug: 'deepseek-ipo-250b',
    date: '2026-12-10',
    category: 'Technology',
    source: 'The Straits Times',
    url: 'https://www.straitstimes.com/asia/east-asia/deepseek-weighs-us250-billion-ipo-valuation-filing-by-early-february-people-say',
    verified: true,
    titleBn: 'DeepSeek $২৫০ বিলিয়ন মূল্যায়নে IPO ভাবছে — ফাইলিং ফেব্রুয়ারির শুরুতে',
    titleEn: 'DeepSeek weighs a $250B IPO valuation — filing by early February',
    titleBl: 'DeepSeek $250 billion mulyayone IPO bhabche — filing February r shurute',
    bodyBn:
      'রয়টার্সের খবর — চীনা এআই স্টার্টআপ DeepSeek প্রায় $২৫০ বিলিয়ন মূল্যায়নে শাংহাই IPO ভাবছে, আর ২০২৭ সালের ফেব্রুয়ারির শুরুতে (৬ ফেব্রুয়ারির মধ্যে) নথি জমা দেওয়ার লক্ষ্য। অক্টোবরে $৯০ বিলিয়নের বেশি মূল্যায়নের পর এটা প্রায় তিন গুণ। STAR মার্কেটে ২০২৭ সালের মাঝামাঝি তালিকাভুক্তির আশা। তবে মূল্যায়ন আর সময়সূচি — কোনোটাই চূড়ান্ত নয়, বদলাতে পারে।',
    bodyEn:
      'DeepSeek is seeking a valuation of around $250 billion in a planned Shanghai IPO and aims to file documents by early February 2027, two people with knowledge of the matter told Reuters. That is nearly triple its October 2026 valuation of over $90 billion. The listing would be on Shanghai\'s STAR Market, with a possible mid-2027 debut. Both the valuation and timetable are not final and could change.',
    bodyBl:
      'Reuters er khobor — China AI startup DeepSeek pray $250 billion mulyayone Shanghai IPO bhabche, ar 2027 saler February r shurute (6 February r moddhe) nothi joma dewar lokkho. October e $90 billion er beshi mulyayoner por eta pray tin gun. STAR market e 2027 saler majhamajhi talikabhuktir asha. Tobe mulyayon ar somoysuchi — konotai churanto noy, bodlate pare.',
    whyBn: 'চীনা এআই কোম্পানিগুলো এখন শেয়ারবাজারে যাচ্ছে — বিশ্বের এআই মানচিত্রে বড় পরিবর্তন।',
    whyEn: 'Chinese AI companies are heading to the stock market — a big shift in the world AI map.',
  },
  {
    slug: 'ercot-texas-datacenters',
    date: '2026-12-11',
    category: 'Technology',
    source: 'Reuters',
    url: 'https://www.reuters.com/business/energy/ercot-review-texas-data-centers-disqualifies-18-projects-2026-12-11/',
    verified: true,
    titleBn: 'টেক্সাসে ১৮টি ডেটা সেন্টার প্রকল্প বাতিল — বিদ্যুৎ গ্রিডের পর্যালোচনায়',
    titleEn: 'Texas disqualifies 18 data-centre projects after grid review',
    titleBl: 'Texas e 18 ta data centre prokolpo batil — bidyut grid er porjalochonay',
    bodyBn:
      'টেক্সাসের বিদ্যুৎ গ্রিড পরিচালক ERCOT জানিয়েছে — রাজ্যের গ্রিডে যুক্ত হতে চাওয়া ১৮টি ডেটা সেন্টার প্রকল্প পর্যালোচনার পর বাতিল হয়েছে। বাতিল প্রকল্পগুলোর মোট ক্ষমতা ১১,২৩৭ মেগাওয়াট। টেক্সাসের পাবলিক ইউটিলিটি কমিশন ১৭ ডিসেম্বরের খোলা সভায় পর্যালোচনা নিয়ে আলোচনা করবে।',
    bodyEn:
      'The Electric Reliability Council of Texas (ERCOT) said it had disqualified 18 data-centre projects seeking to connect to the state\'s power grid after a review. The disqualified projects accounted for 11,237 megawatts. The Public Utility Commission of Texas will discuss the review at its 17 December open meeting.',
    bodyBl:
      'Texas er bidyut grid porichalok ERCOT janiyeche — rajjer grid e jukto hote chawa 18 ta data centre prokolpo porjalochonar por batil hoyeche. Batil prokolpogulor mot khomota 11,237 megawatt. Texas er Public Utility Commission 17 December er khola sovay porjalochona niye alochona korbe.',
    whyBn: 'ডেটা সেন্টারের বিদ্যুৎ চাহিদা এখন গ্রিডের সীমা ছুঁয়েছে — নতুন প্রকল্পে লাগাম আসছে।',
    whyEn: 'Data-centre power demand has hit grid limits — new projects are facing a brake.',
  },
  {
    slug: 'nvidia-ceo-classified-briefing',
    date: '2026-12-10',
    category: 'Technology',
    source: 'Reuters',
    url: 'https://www.reuters.com/business/us-lawmakers-grill-nvidia-ceo-classified-intelligence-briefing-2026-12-10/',
    verified: true,
    titleBn: 'মার্কিন আইনপ্রণেতারা গোপন বৈঠকে জেরা করলেন এনভিডিয়া CEO-কে',
    titleEn: 'US lawmakers grill Nvidia CEO in classified intelligence briefing',
    titleBl: 'Markin aainpronetara gopon boithoke jera korlen Nvidia CEO ke',
    bodyBn:
      'এনভিডিয়ার CEO জেনসেন হুয়াং বৃহস্পতিবার হাউস ইন্টেলিজেন্স কমিটির গোপন ব্রিফিংয়ে আইনপ্রণেতাদের জেরার মুখে পড়েন। যুক্তরাষ্ট্র ও সিঙ্গাপুরের কর্তৃপক্ষ Megaspeed-কে তদন্ত করছে — এনভিডিয়ার সাবেক এই বড় গ্রাহকের বিরুদ্ধে রপ্তানি নিয়ম ভেঙে চীনে এনভিডিয়া চিপ পাচারের অভিযোগ। বেইজিং অভিযোগ অস্বীকার করেছে।',
    bodyEn:
      'Nvidia CEO Jensen Huang faced another grilling from lawmakers on Thursday, this time in a classified House Intelligence Committee briefing. US and Singaporean authorities are investigating Megaspeed, a key former Nvidia customer, for potentially smuggling Nvidia\'s prized chips to China in violation of US export rules. Beijing denies the allegations.',
    bodyBl:
      'Nvidia r CEO Jensen Huang Brihospotibar House Intelligence Committee r gopon briefing e aainpronetader jerar mukhe poren. Juktorashtro o Singapore er kortripokkho Megaspeed ke todonto korche — Nvidia r sabek ei boro grahoker biruddhe roptani niyom bhenge China te Nvidia chip pacharer obhijog. Beijing obhijog oshshikar koreche.',
    whyBn: 'চিপ পাচারের তদন্ত এখন কোম্পানির শীর্ষ পর্যায়ে পৌঁছেছে — এর ফল পুরো শিল্পে পড়বে।',
    whyEn: 'The chip-smuggling investigation has reached the company\'s top — its outcome will ripple across the industry.',
  },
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
