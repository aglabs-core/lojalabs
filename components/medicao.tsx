import Script from "next/script";

export function Medicao() {
  const meta = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
  const clarity = process.env.NEXT_PUBLIC_CLARITY_ID;
  if (!meta && !ga4 && !clarity) return null;

  return (
    <>
      <link rel="stylesheet" href="/medicao.css" />
      <Script
        id="medicao"
        src="/medicao.js"
        strategy="afterInteractive"
        data-meta={meta}
        data-ga4={ga4}
        data-clarity={clarity}
      />
    </>
  );
}
