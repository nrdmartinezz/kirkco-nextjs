/**
 * WEBPRO LogDash — first-party analytics. Emits a deferred script tag when
 * `site.analytics.logdash` is set; separate from third-party tags in Analytics.
 */
import Script from 'next/script';
import { site } from '@/config/site';

export function LogDash() {
  const websiteId = site.analytics.logdash;
  if (!websiteId) return null;

  return (
    <>
      <Script
        src="https://logdash-east.webpro.com/script.js"
        strategy="afterInteractive"
        data-website-id={websiteId}
      />
      <Script
        src="https://logdash-east.webpro.com/recorder.js"
        strategy="afterInteractive"
        data-website-id={websiteId}
      />
    </>
  );
}
