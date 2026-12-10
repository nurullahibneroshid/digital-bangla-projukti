import { notFound } from 'next/navigation';
import { getNews } from '../../../lib/db';
import NewsDetail from '../../../components/NewsDetail';

export async function generateStaticParams() {
  const news = await getNews();
  return news.map((n) => ({ slug: n.slug }));
}

export default async function NewsItemPage({ params }) {
  const { slug } = await params;
  const news = await getNews();
  const n = news.find((x) => x.slug === slug);
  if (!n) notFound();

  return <NewsDetail item={n} />;
}
