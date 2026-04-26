import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "《21天造出AI工具站分享會》免費登記",
  description:
    "Chris Lau × 朱Sir：Vibe Coding、海外 AI 工具站與變現實戰。每月一場，不設回放，限額免費 Zoom 分享會。",
};

const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

export default function ActivitiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* META PIXEL: set NEXT_PUBLIC_META_PIXEL_ID to inject Meta Pixel base code */}
      {pixelId ? (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${pixelId}');
fbq('track','PageView');
          `.trim()}
        </Script>
      ) : null}
      <div className="activities-landing-scope min-w-0">{children}</div>
    </>
  );
}
