import { PROMPTS } from '../../lib/data';

export default function PromptsPage() {
  return (
    <>
      <h1>প্রম্পট লাইব্রেরি</h1>
      <p className="muted">
        ডিজিটাল বাংলা প্রযুক্তির নিজের লেখা প্রম্পট — যাচাই করা টুলগুলোর জন্য। কপি করে নিজের কাজে ব্যবহার করুন।
      </p>
      {PROMPTS.map((pr) => (
        <article key={pr.slug} className="card">
          <span className="chip">{pr.tool}</span>
          <h3>{pr.titleBn}</h3>
          <p>{pr.titleEn}</p>
          <pre className="prompt">{pr.promptBn}</pre>
          <p>{pr.howBn}</p>
          <p className="muted">{pr.howEn}</p>
        </article>
      ))}
    </>
  );
}
