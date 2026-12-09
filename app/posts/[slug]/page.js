import { notFound } from 'next/navigation';
import { getPosts } from '../../../lib/db';
import PostDetail from '../../../components/PostDetail';

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const posts = await getPosts();
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  return <PostDetail post={p} />;
}
