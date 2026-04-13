import type { Metadata } from "next";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { SITE_INFO } from "@/data/app";

export const metadata: Metadata = {
  title: "Terms of Service – Royal X Casino Guide",
  description: "Terms of Service for the Royal X Casino guide website. Read our terms before using this site.",
  alternates: { canonical: `${SITE_INFO.url}/terms-of-service` },
  robots: { index: false, follow: true },
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ name: "Terms of Service", href: "/terms-of-service" }]} />
      <h1 className="text-3xl font-extrabold text-white mb-2">Terms of Service</h1>
      <p className="text-gray-500 text-sm mb-10">Last updated: April 2026</p>
      <div className="prose-casino space-y-4">
        <p>By accessing and using the Royal X Casino Guide website at {SITE_INFO.url}, you agree to these Terms of Service. If you do not agree, please do not use this website.</p>

        <h2>1. Nature of This Website</h2>
        <p>This website is an independent information and guide resource about the Royal X Casino mobile app. We are not the developers, operators, or official representatives of Royal X Casino. All information is provided for informational purposes only.</p>

        <h2>2. Age Restriction</h2>
        <p>This website is intended for adults aged 18 years and over. By using this site, you confirm that you are at least 18 years old. We do not knowingly provide content to minors.</p>

        <h2>3. Affiliate Links</h2>
        <p>This website contains affiliate links. When you click these links and complete a qualifying action, we may earn a commission. This does not affect the price you pay. We disclose all affiliate relationships in accordance with applicable advertising standards.</p>

        <h2>4. Accuracy of Information</h2>
        <p>We make every effort to ensure the information on this website is accurate and up-to-date. However, we cannot guarantee the accuracy, completeness, or timeliness of all information, including bonus offers, game availability, and app version details. Always verify information directly with Royal X Casino.</p>

        <h2>5. No Gambling Advice</h2>
        <p>Nothing on this website constitutes professional gambling advice. All tips, strategies, and information are for educational and entertainment purposes only. Gambling involves financial risk. You are solely responsible for your gambling decisions.</p>

        <h2>6. Responsible Gambling</h2>
        <p>We strongly encourage responsible gambling practices. We provide links to gambling support organisations and urge users to set strict budgets and seek help if gambling becomes a problem. See our <a href="/responsible-gambling">Responsible Gambling</a> page.</p>

        <h2>7. Intellectual Property</h2>
        <p>All original content on this website — including text, layouts, and graphics — is the property of Royal X Casino Guide. You may not reproduce, republish, or redistribute our content without prior written permission.</p>

        <h2>8. Third-Party Websites</h2>
        <p>This site links to third-party websites, including the Royal X Casino app and external resources. We are not responsible for the content, security, or practices of any third-party websites.</p>

        <h2>9. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, Royal X Casino Guide shall not be liable for any direct, indirect, incidental, or consequential loss arising from your use of this website or any linked website, including any loss resulting from gambling activity.</p>

        <h2>10. Changes to These Terms</h2>
        <p>We reserve the right to update these Terms at any time. Continued use of the website after changes constitutes your acceptance of the updated Terms.</p>

        <h2>11. Contact</h2>
        <p>For questions about these Terms, contact us at info@royalxcasino.net.</p>
      </div>
    </div>
  );
}
