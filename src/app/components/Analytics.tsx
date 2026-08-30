import Script from 'next/script';

import { GOOGLE_ANALYTICS_MEASUREMENT_ID } from '@/core/crosscutting/analytics';

type AnalyticsProps = {
  measurementId?: string;
};

export function Analytics({
  measurementId = GOOGLE_ANALYTICS_MEASUREMENT_ID,
}: AnalyticsProps) {
  if (!measurementId) {
    return null;
  }

  return (
    <>
      <Script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
}
