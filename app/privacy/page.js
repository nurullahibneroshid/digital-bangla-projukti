'use client';
import { useLang } from '../../components/LanguageProvider';


export default function PrivacyPage() {
  const { t } = useLang();
  return (
    <>
      <h1>{t.privacyTitle}</h1>
      <p>{t.privacyP1}</p>
      <p>{t.privacyP2}</p>
      <p>{t.privacyP3}</p>
      <p>{t.privacyP4}</p>
    </>
  );
}
