import Link from 'next/link';
import { getPosts } from '../../lib/db';

export default async function PostsPage() {
  const posts = await getPosts();
  return (
    <>
      <h1>পোস্ট</h1>
      <p className="muted">
        প্রতিটি পোস্ট ৫টি যাচাই শেষে প্রকাশ করা হয়: টুলটি আসলেই আছে কি না, অফিসিয়াল লিংক ঠিক কি না,
        দাম ঠিক কি না, খবরটি নতুন কি না, আর বাংলাদেশ থেকে ব্যবহার করা যায় কি না। ফেল করা পোস্ট এখানে নেই।
      </p>
      {posts.map((p) => (
        <article key={p.slug} className="card">
          <span className="chip">{p.category}</span>
          <span className="chip">{p.source}</span>
          <span className="muted">{p.date}</span>
          <h3><Link href={`/posts/${p.slug}`}>{p.titleBn}</Link></h3>
          <p>{p.angleBn}</p>
          <p className="price">{p.priceBn}</p>
        </article>
      ))}
    </>
  );
}
