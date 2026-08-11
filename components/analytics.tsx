import Script from "next/script";

const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const src =
  process.env.NEXT_PUBLIC_UMAMI_SRC ?? "https://cloud.umami.is/script.js";

export function Analytics() {
  if (!websiteId) return null;
  return (
    <Script src={src} data-website-id={websiteId} strategy="afterInteractive" />
  );
}
