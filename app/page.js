import Link from 'next/link';
import { POSTS, TOOLS, PROMPTS, VIDEO_GUIDES, SITE, CATEGORIES } from '../lib/data';
import { SpinWheel, NewsletterSignup, FeedbackForm, FactCards } from '../components/engagement';
import { RecentlyViewed } from '../components/RecentlyViewed';
import ChatBox from '../components/ChatBox';

export default function Home() {
  const latest = POSTS.slice(0, 4);
  const pick = POSTS[0];
  const stats = [
    { n: TOOLS.length, label: 'যাচাই করা টুল' },
    { n: POSTS.length, label: 'যাচাই করা পোস্ট' },
    { n: PROMPTS.length, label: 'প্রম্পট' },
    { n: VIDEO_GUIDES.length, label: 'ভিডিও গাইড' },
    { n: CATEGORIES.length - 1, label: 'বিভাগ' },
  ];
  return (
    <>
      <section className="hero">
        <h1>{SITE.nameBn}</h1>
        <p>{SITE.taglineBn}</p>
        <p>প্রতিদিন নতুন টুল, প্রম্পট আর ভিডিও বানানো — বাংলাদেশ, পশ্চিমবঙ্গ আর প্রবাসের সব বাঙালির জন্য।</p>
        <Link href="/tools" className="btn">টুল দেখুন</Link>
        <Link href="/posts" className="btn secondary">আজকের পোস্ট</Link>
      </section>

      <section>
        <h2>ডিজিটাল বাংলা প্রযুক্তি সংখ্যায়</h2>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat"><b>{s.n}</b><span>{s.label}</span></div>
          ))}
        </div>
      </section>

      <section>
        <h2>আজকের বাছাই</h2>
        <p className="muted">আজকের সবচেয়ে কাজের খবর — যাচাই করা।</p>
        <article className="card">
          <span className="chip">{pick.category}</span>
          <span className="chip">{pick.source}</span>
          <h3><Link href={`/posts/${pick.slug}`}>{pick.titleBn}</Link></h3>
          <p>{pick.angleBn}</p>
          <p className="price">{pick.priceBn}</p>
        </article>
      </section>

      <section>
        <h2>সম্প্রতি দেখা</h2>
        <RecentlyViewed />
      </section>

      <section>
        <h2>আজকের যাচাই করা পোস্ট</h2>
        <p className="muted">৯ ডিসেম্বর ২০২৬ — ৫টি যাচাই শেষে পাস করা ১০টি পোস্ট। যাচাইয়ে ফেল করা কিছু এখানে নেই।</p>
        {latest.map((p) => (
          <article key={p.slug} className="card">
            <span className="chip">{p.category}</span>
            <span className="chip">{p.source}</span>
            <span className="muted">{p.date}</span>
            <h3><Link href={`/posts/${p.slug}`}>{p.titleBn}</Link></h3>
            <p>{p.angleBn}</p>
            <p className="price">{p.priceBn}</p>
          </article>
        ))}
        <p><Link href="/posts" className="btn">সব ১০টি পোস্ট দেখুন</Link></p>
      </section>

      <section>
        <h2>টুল ডিরেক্টরি</h2>
        <p className="muted">যাচাই করা টুলগুলো এক জায়গায় — খুঁজুন, দাম দেখুন, অফিসিয়াল লিংকে যান।</p>
        {TOOLS.slice(0, 4).map((t) => (
          <article key={t.slug} className="card">
            <h3>{t.nameBn} ({t.name})</h3>
            <p>{t.descBn}</p>
            <p className="price">{t.priceBn}</p>
          </article>
        ))}
        <p><Link href="/tools" className="btn">সব টুল দেখুন</Link></p>
      </section>

      <section>
        <h2>প্রম্পট লাইব্রেরি</h2>
        <p>{PROMPTS.length}টি প্রম্পট — ছবি, ভিডিও আর কাজের জন্য।</p>
        <p><Link href="/prompts" className="btn">প্রম্পট দেখুন</Link></p>
      </section>

      <section>
        <h2>ভিডিও গাইড</h2>
        <p>{VIDEO_GUIDES.length}টি গাইড — ৪৫ সেকেন্ডের ভিডিও থেকে ফ্রি কোর্স পর্যন্ত।</p>
        <p><Link href="/video-guides" className="btn">গাইড দেখুন</Link></p>
      </section>

      <section>
        <h2>প্রযুক্তি কুইজ</h2>
        <p>৮টি প্রশ্ন — যাচাই করা পোস্ট থেকেই। সঠিক উত্তরে ১০ পয়েন্ট করে।</p>
        <p><Link href="/quiz" className="btn">কুইজ খেলুন</Link></p>
      </section>

      <section>
        <h2>টুলের সেট ও শেখার পরিকল্পনা</h2>
        <p>এক কাজের জন্য টুলের সেট, আর ৭ দিনের শেখার পথ — সব ফ্রি উপাদান দিয়ে সাজানো।</p>
        <p>
          <Link href="/bundles" className="btn">সেট দেখুন</Link>
          <Link href="/plans" className="btn secondary">পরিকল্পনা দেখুন</Link>
        </p>
      </section>

      <section>
        <h2>দল বেঁধে শেখা, ওয়ার্কশপ ও অগ্রগতি</h2>
        <p>বন্ধুদের সঙ্গে দল বানান, ওয়ার্কশপে আগ্রহ জানান, আর নিজের অগ্রগতি দেখুন।</p>
        <p>
          <Link href="/group" className="btn">দল বানান</Link>
          <Link href="/events" className="btn secondary">ওয়ার্কশপ</Link>
          <Link href="/track" className="btn secondary">অগ্রগতি দেখুন</Link>
          <Link href="/points" className="btn secondary">পয়েন্ট</Link>
        </p>
      </section>

      <section>
        <h2>জানার কথা</h2>
        <FactCards />
      </section>

      <section id="chat">
        <ChatBox />
      </section>

      <SpinWheel />
      <NewsletterSignup />
      <FeedbackForm />
    </>
  );
}
