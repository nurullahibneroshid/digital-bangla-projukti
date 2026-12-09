import { PLANS } from '../../lib/extra';

export default function PlansPage() {
  return (
    <>
      <h1>শেখার পরিকল্পনা — ৭ দিনের পথ</h1>
      <p className="muted">প্রতিটি পরিকল্পনা শুধু যাচাই করা, বেশিরভাগ ফ্রি উপাদান দিয়ে সাজানো। কোনো কোর্স বিক্রি করা হয় না।</p>
      {PLANS.map((p) => (
        <article key={p.slug} className="card">
          <h2>{p.titleBn}</h2>
          <p className="muted">{p.titleEn}</p>
          <ol>
            {p.daysBn.map((d, i) => (
              <li key={i}>{d}<br /><span className="muted">{p.daysEn[i]}</span></li>
            ))}
          </ol>
        </article>
      ))}
    </>
  );
}
