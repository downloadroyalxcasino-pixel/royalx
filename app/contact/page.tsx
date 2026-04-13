import type { Metadata } from "next";
import { Mail, MessageCircle, Send } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { SITE_INFO, APP_INFO } from "@/data/app";

export const metadata: Metadata = {
  title: "Contact – Royal X Casino Guide",
  description: "Contact the Royal X Casino guide team or reach Royal X Casino's official 24/7 customer support via WhatsApp, Telegram, Email and Live Chat.",
  alternates: { canonical: `${SITE_INFO.url}/contact` },
};

const SUPPORT_CHANNELS = [
  { icon: MessageCircle, label: "WhatsApp", color: "text-green-400", desc: "Chat with the Royal X Casino support team instantly on WhatsApp. Available 24/7." },
  { icon: Send, label: "Telegram", color: "text-blue-400", desc: "Join the official Royal X Casino Telegram channel for updates and support." },
  { icon: Mail, label: "Email Support", color: "text-yellow-400", desc: "Send a detailed query to the support team email for account or payment issues." },
  { icon: MessageCircle, label: "Live Chat", color: "text-purple-400", desc: "Use the in-app live chat feature for real-time help while you are in the Royal X Casino app." },
];

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />

      <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
        <span className="text-yellow-400">Contact</span> & Support
      </h1>
      <p className="text-gray-400 leading-relaxed mb-10 max-w-xl">
        Need help? Royal X Casino offers 24/7 customer support through multiple channels. You can also reach our guide team for questions about the content on this site.
      </p>

      {/* Royal X Casino Support */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-5">Royal X Casino Official Support</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SUPPORT_CHANNELS.map((ch) => (
            <div key={ch.label} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <ch.icon className={`w-7 h-7 ${ch.color} mb-3`} />
              <h3 className="font-bold text-white mb-2">{ch.label}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{ch.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-500 text-sm mt-4">
          Support contacts are available inside the Royal X Casino app under the Help or Support section.
        </p>
      </div>

      {/* Contact our site */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-10">
        <h2 className="text-xl font-bold text-white mb-2">Contact This Website</h2>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">
          For questions, corrections, or partnership enquiries related to the content on this guide site, please reach out via email. We aim to respond within 24–48 hours.
        </p>
        <a
          href="mailto:downloadroyalxcasino@gmail.com"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 rounded-lg font-medium hover:bg-yellow-400/20 transition-all text-sm"
        >
          <Mail className="w-4 h-4" />
          downloadroyalxcasino@gmail.com
        </a>
      </div>

      <div className="bg-amber-950/30 border border-amber-800/30 rounded-xl p-5 text-sm text-gray-400 leading-relaxed">
        <strong className="text-amber-400">Disclaimer:</strong> This is an independent guide website. We are not the official Royal X Casino app developers. For account issues, payment problems, or technical support, always contact Royal X Casino directly through their official in-app support channels.
      </div>
    </div>
  );
}
