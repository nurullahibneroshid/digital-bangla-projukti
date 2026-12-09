import { VIDEO_GUIDES } from '../../lib/data';

export default function VideoGuidesPage() {
  return (
    <>
      <h1>ভিডিও গাইড</h1>
      <p className="muted">যাচাই করা ভিডিও টুল আর ফ্রি কোর্সের ধাপে ধাপে গাইড।</p>
      {VIDEO_GUIDES.map((g) => (
        <article key={g.slug} className="card">
          <h3>{g.titleBn}</h3>
          <p>{g.titleEn}</p>
          <ol>
            {g.stepsBn.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="price">{g.priceBn}</p>
          <p>
            <a href={g.url} target="_blank" rel="noreferrer">অফিসিয়াল লিংক</a>
          </p>
        </article>
      ))}
    </>
  );
}
