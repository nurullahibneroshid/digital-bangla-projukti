import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPosts } from '../../../lib/db';
import { RecordRecent } from '../../../components/RecentlyViewed';

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const posts = await getPosts();
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article>
      <RecordRecent item={{ title: p.titleBn, href: `/posts/${p.slug}` }} />
      <p>
        <Link href="/posts">← সব পোস্ট</Link>
      </p>
      <span className="chip">{p.category}</span>
      <span className="chip">{p.source}</span>
      <span className="muted">{p.date}</span>
      <h1>{p.titleBn}</h1>

      <div className="lang-block">
        <div className="lang-label">বাংলা</div>
        <p>{p.bodyBn}</p>
      </div>
      <div className="lang-block en">
        <div className="lang-label">English</div>
        <p>{p.bodyEn}</p>
      </div>
      <div className="lang-block bl">
        <div className="lang-label">Banglish</div>
        <p>{p.bodyBl}</p>
      </div>

      <div className="card">
        <p><strong>দাম:</strong> {p.priceBn}</p>
        <p><strong>Price:</strong> {p.priceEn}</p>
        <p>
          <a href={p.url} target="_blank" rel="noreferrer">অফিসিয়াল লিংক — {p.source}</a>
        </p>
        <p className="muted">এই পোস্টটি ৯ ডিসেম্বর ২০২৬ যাচাই করে প্রকাশ করা হয়েছে।</p>
      </div>
    </article>
  );
}
