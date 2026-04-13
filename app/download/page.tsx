import type { Metadata } from "next";
import Link from "next/link";
import { Download, Shield, Smartphone, CheckCircle, AlertTriangle, ChevronRight, Star } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import FaqAccordion from "@/components/ui/FaqAccordion";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SchemaScript from "@/components/seo/SchemaScript";
import SectionHeading from "@/components/ui/SectionHeading";
import { softwareApplicationSchema, howToSchema, faqSchema } from "@/lib/schema";
import { APP_INFO, SITE_INFO } from "@/data/app";
import { DOWNLOAD_FAQS } from "@/data/faqs";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Download Royal X Casino APK V2.54.1 – Latest Version for Android",
  description:
    "Download Royal X Casino APK latest version V2.54.1 (9MB) for Android 4.0+. Free, safe and official download. Step-by-step install guide included.",
  alternates: { canonical: `${SITE_INFO.url}/download` },
};

const downloadGuide = GUIDES.find((g) => g.slug === "download-install")!;

const VERSION_HISTORY = [
  { version: "V2.54.1", date: "April 2026", size: "9MB", status: "Latest" },
  { version: "V2.50.0", date: "February 2026", size: "8.8MB", status: "Older" },
  { version: "V2.45.0", date: "November 2025", size: "8.5MB", status: "Older" },
  { version: "V2.40.0", date: "August 2025", size: "8.2MB", status: "Older" },
];

export default function DownloadPage() {
  return (
    <>
      <SchemaScript schema={softwareApplicationSchema()} />
      <SchemaScript
        schema={howToSchema({
          title: downloadGuide.title,
          description: downloadGuide.intro,
          steps: downloadGuide.steps,
        })}
      />
      <SchemaScript schema={faqSchema(DOWNLOAD_FAQS)} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs items={[{ name: "Download", href: "/download" }]} />

        {/* Hero */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 mb-10 text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-1.5 text-sm text-yellow-400 font-medium mb-4">
            <Download className="w-4 h-4" />
            Free Download — No Registration Required
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            Download Royal<span className="text-yellow-400">X</span> Casino APK
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto mb-6">
            Get the latest version {APP_INFO.version} directly from the official source. Safe, secure, and only 9MB.
          </p>

          {/* App stats row */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-sm">
            {[
              { label: "Version", value: APP_INFO.version },
              { label: "File Size", value: APP_INFO.size },
              { label: "Android", value: APP_INFO.requirements },
              { label: "Downloads", value: APP_INFO.downloads },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-yellow-400 font-bold text-lg">{stat.value}</p>
                <p className="text-gray-500 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
            <Star className="w-5 h-5 fill-yellow-400/50 text-yellow-400" />
            <span className="text-yellow-400 font-bold ml-1">{APP_INFO.rating}/5</span>
          </div>

          <DownloadButton size="lg" />
          <p className="text-xs text-gray-600 mt-4">Free to download · No hidden fees · Official APK</p>
        </div>

        {/* Important notice */}
        <div className="bg-amber-950/50 border border-amber-800/50 rounded-xl p-5 mb-10 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-amber-400 mb-1">Important Before You Download</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Royal X Casino is not available on the Google Play Store. You must download the APK from the official website. 
              Before installing, go to <strong>Settings → Security & Privacy</strong> on your Android device and enable <strong>Install from Unknown Sources</strong>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Install guide */}
            <SectionHeading title="Installation Guide" subtitle="Follow these steps to install Royal X Casino on your Android device" />
            <ol className="space-y-6 mb-10">
              {downloadGuide.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black text-sm flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex-1">
                    <h3 className="font-bold text-white mb-1">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Tips */}
            {downloadGuide.tips && (
              <div className="bg-gray-800/50 border border-green-900/30 rounded-xl p-5 mb-10">
                <h3 className="font-bold text-green-400 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" /> Pro Tips
                </h3>
                <ul className="space-y-2">
                  {downloadGuide.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Version history */}
            <SectionHeading title="Version History" />
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden mb-10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700 bg-gray-900/50">
                    {["Version", "Release Date", "File Size", "Status"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-gray-400 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {VERSION_HISTORY.map((row) => (
                    <tr key={row.version} className="hover:bg-gray-800/30 transition-colors">
                      <td className="px-4 py-3 font-semibold text-white">{row.version}</td>
                      <td className="px-4 py-3 text-gray-400">{row.date}</td>
                      <td className="px-4 py-3 text-gray-400">{row.size}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${row.status === "Latest" ? "bg-green-900/50 text-green-400 border border-green-800/50" : "bg-gray-700 text-gray-400"}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* FAQ */}
            <SectionHeading title="Download FAQs" />
            <FaqAccordion faqs={DOWNLOAD_FAQS} />
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            {/* App specs */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-yellow-400" /> App Specifications
              </h3>
              <dl className="space-y-3 text-sm">
                {[
                  ["App Name", APP_INFO.name],
                  ["Version", APP_INFO.version],
                  ["File Size", APP_INFO.size],
                  ["OS", APP_INFO.requirements],
                  ["Language", APP_INFO.language],
                  ["Category", APP_INFO.category],
                  ["Downloads", APP_INFO.downloads],
                  ["Price", "Free"],
                ].map(([key, val]) => (
                  <div key={key} className="flex justify-between">
                    <dt className="text-gray-400">{key}</dt>
                    <dd className="text-yellow-400 font-semibold text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Security */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" /> Security Features
              </h3>
              <ul className="space-y-2">
                {["SSL Encryption", "Two-Factor Authentication", "Data Encryption", "Secure Transactions", "Verified APK File"].map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* After download links */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <h3 className="font-bold text-white mb-4">After Installing</h3>
              <div className="space-y-2">
                {[
                  { href: "/how-to/sign-up", label: "How to Create an Account" },
                  { href: "/how-to/deposit", label: "How to Deposit" },
                  { href: "/bonuses", label: "Claim Your Welcome Bonus" },
                  { href: "/games", label: "Browse All Games" },
                  { href: "/winning-tips", label: "Winning Tips & Tricks" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between text-sm text-gray-300 hover:text-yellow-400 py-1.5 transition-colors group"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-yellow-400" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10 py-10 border-t border-gray-800">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Download?</h2>
          <p className="text-gray-400 mb-6 text-sm">Free, safe, and instant. No registration needed to download.</p>
          <DownloadButton size="lg" />
        </div>
      </div>
    </>
  );
}
