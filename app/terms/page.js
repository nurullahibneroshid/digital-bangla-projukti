'use client';
import { useLang } from '../../components/LanguageProvider';


export default function TermsPage() {
  const { t } = useLang();
  return (
    <>
      <h1>{t.termsTitle}</h1>
      <p>{t.termsP1}</p>
      <p>{t.termsP2}</p>
      <p>{t.termsP3}</p>
      <p>{t.termsP4}</p>
    </>
  );
}
