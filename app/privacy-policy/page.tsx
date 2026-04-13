import type { Metadata } from "next";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { SITE_INFO } from "@/data/app";

export const metadata: Metadata = {
  title: "Privacy Policy – Royal X Casino Guide",
  description: "Privacy Policy for the Royal X Casino guide website. Learn how we collect, use, and protect your information.",
  alternates: { canonical: `${SITE_INFO.url}/privacy-policy` },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />
      <h1 className="text-3xl font-extrabold text-white mb-2">Privacy Policy</h1>
      <p className="text-gray-500 text-sm mb-10">Last updated: April 2026</p>
      <div className="prose-casino space-y-4">
        <p>This Privacy Policy describes how Royal X Casino Guide (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) collects, uses, and shares information when you visit our website at {SITE_INFO.url}.</p>

        <h2>Information We Collect</h2>
        <p>We collect information you provide directly (such as when you contact us via email) and information collected automatically through your use of our website, including:</p>
        <ul>
          <li>Device type, browser, and operating system</li>
          <li>Pages visited and time spent on each page</li>
          <li>Referring URL and exit pages</li>
          <li>Country and general geographic location (not precise)</li>
        </ul>

        <h2>How We Use Your Information</h2>
        <p>We use the collected information to:</p>
        <ul>
          <li>Improve the content and structure of the website</li>
          <li>Understand which pages and guides are most helpful</li>
          <li>Respond to your contact requests</li>
          <li>Monitor website performance and detect errors</li>
        </ul>

        <h2>Cookies</h2>
        <p>We use cookies and similar tracking technologies to collect analytics data. This includes Google Analytics (GA4), which collects anonymised usage data. You can opt out of Google Analytics tracking by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="nofollow noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>.</p>

        <h2>Third-Party Links</h2>
        <p>Our website contains links to third-party websites, including the Royal X Casino app and affiliate partners. We are not responsible for the privacy practices of those websites. We recommend reading their privacy policies before providing any personal information.</p>

        <h2>Affiliate Disclosure</h2>
        <p>Some links on this website are affiliate links. If you click a link and make a qualifying action (such as registering), we may earn a commission. This does not increase the cost to you in any way.</p>

        <h2>Data Retention</h2>
        <p>Analytics data is retained according to Google Analytics default retention settings. Contact form submissions are retained until the matter is resolved.</p>

        <h2>Your Rights</h2>
        <p>You have the right to request access to, correction of, or deletion of any personal data we hold about you. To exercise these rights, contact us at info@royalxcasino.net.</p>

        <h2>Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. The updated version will be published on this page with a revised &quot;Last updated&quot; date.</p>

        <h2>Contact</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at info@royalxcasino.net.</p>
      </div>
    </div>
  );
}
