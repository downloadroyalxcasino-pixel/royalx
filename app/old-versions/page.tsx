import type { Metadata } from "next";
import Link from "next/link";
import { History, Download, AlertTriangle, ChevronRight, CheckCircle } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SchemaScript from "@/components/seo/SchemaScript";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_INFO, APP_INFO } from "@/data/app";

export const metadata: Metadata = {
  title: "Royal X Casino Old Versions – APK Version History",
  description:
    "View the complete Royal X Casino APK version history. Find out what changed in each update and why you should always use the latest version.",
  alternates: { canonical: `${SITE_INFO.url}/old-versions` },
};

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Old Versions", href: "/old-versions" },
];

const VERSIONS = [
  {
    version: "V2.54.1",
    date: "April 2026",
    status: "latest",
    size: "9MB",
    changes: [
      "Latest stable release — recommended for all users",
      "Performance improvements and bug fixes",
      "New game modes added to the game gallery",
      "Improved transaction speed for deposits and withdrawals",
      "Enhanced security with updated SSL encryption",
    ],
  },
  {
    version: "V2.50.0",
    date: "February 2026",
    status: "old",
    size: "8.8MB",
    changes: [
      "Added Dragon Tiger and Teen Patti live game modes",
      "Referral system revamped with higher rewards",
      "UI improvements across the main menu",
      "Fixed login issues on some Android 12+ devices",
    ],
  },
  {
    version: "V2.45.0",
    date: "December 2025",
    status: "old",
    size: "8.5MB",
    changes: [
      "Introduced seasonal bonus events",
      "Added Rummy and Poker to the game gallery",
      "Improved offline practice mode",
      "JazzCash withdrawal support added",
    ],
  },
  {
    version: "V2.40.0",
    date: "October 2025",
    status: "old",
    size: "8.2MB",
    changes: [
      "Added Crash and Mines game modes",
      "Multi-language support expanded (Urdu improved)",
      "Notification system for daily bonuses",
      "Minor bug fixes and stability updates",
    ],
  },
  {
    version: "V2.35.0",
    date: "August 2025",
    status: "old",
    size: "8.0MB",
    changes: [
      "Initial Easypaisa integration for deposits",
      "Leaderboard system introduced",
      "Free practice mode without internet",
      "Account binding with email added",
    ],
  },
  {
    version: "V2.30.0",
    date: "June 2025",
    status: "old",
    size: "7.7MB",
    changes: [
      "Welcome bonus system launched",
      "Basic card games collection released",
      "Android 4.0 compatibility added",
      "Initial Pakistan server launch",
    ],
  },
];

export default function OldVersionsPage() {
  const bcSchema = breadcrumbSchema(
    breadcrumbs.map((b) => ({ name: b.name, url: `${SITE_INFO.url}${b.href}` }))
  );

  return (
    <>
      <SchemaScript schema={bcSchema} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-900 to-gray-950 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex items-center gap-3 mb-4 mt-4">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
              <History className="w-6 h-6 text-black" />
            </div>
            <span className="text-yellow-400 font-semibold text-sm uppercase tracking-wide">Version History</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Royal X Casino <span className="text-yellow-400">Old Versions</span> – APK History
          </h1>
          <p className="text-gray-400 leading-relaxed max-w-2xl">
            Here is a complete version history of Royal X Casino APK. We always recommend downloading the latest version for the best performance, security, and access to all new features. The current latest version is <strong className="text-yellow-400">{APP_INFO.version}</strong>.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Warning */}
          <div className="bg-yellow-400/5 border border-yellow-400/20 rounded-xl p-5 flex gap-4">
            <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white font-semibold text-sm mb-1">Always Use the Latest Version</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Old versions of Royal X Casino may have security vulnerabilities, missing features, and compatibility issues with newer Android versions. We strongly recommend always downloading and installing the latest version. Old APK versions listed here are for reference only.
              </p>
            </div>
          </div>

          {/* Latest version CTA */}
          <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/5 border border-yellow-400/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-white font-bold text-lg">Latest Version: {APP_INFO.version}</p>
              <p className="text-gray-400 text-sm">Released April 2026 · {APP_INFO.size} · Android 4.0+</p>
            </div>
            <DownloadButton size="md" label={`Download ${APP_INFO.version}`} />
          </div>

          {/* Version list */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Complete Version History</h2>
            <div className="space-y-5">
              {VERSIONS.map((v) => (
                <div key={v.version}
                  className={`border rounded-2xl p-6 transition-all ${v.status === "latest"
                    ? "bg-yellow-400/5 border-yellow-400/40"
                    : "bg-gray-800/40 border-gray-700"
                  }`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-white font-bold text-xl">{v.version}</span>
                      {v.status === "latest" && (
                        <span className="text-xs text-black bg-yellow-400 px-2 py-0.5 rounded-full font-bold">Latest</span>
                      )}
                      {v.status === "old" && (
                        <span className="text-xs text-gray-400 bg-gray-700 px-2 py-0.5 rounded-full">Old Version</span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{v.date}</span>
                      <span>{v.size}</span>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {v.changes.map((change, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <CheckCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${v.status === "latest" ? "text-yellow-400" : "text-gray-600"}`} />
                        {change}
                      </li>
                    ))}
                  </ul>
                  {v.status === "latest" && (
                    <div className="mt-4">
                      <DownloadButton size="sm" label={`Download ${v.version} (Latest)`} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Why update */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Why You Should Always Update Royal X Casino</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Security Patches", desc: "Each new version includes security updates that protect your account and financial information from threats." },
                { title: "New Games & Features", desc: "Major updates add new game types, bonus events, and platform features that older versions don't have access to." },
                { title: "Bug Fixes", desc: "Old versions often have known bugs including login issues, payment errors, and UI glitches that have been fixed in newer releases." },
                { title: "Better Performance", desc: "Newer versions are optimized for better speed, lower battery usage, and compatibility with the latest Android versions." },
              ].map((item) => (
                <div key={item.title} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
                  <h3 className="text-yellow-400 font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related links */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Related Pages</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/download", label: "Download Latest APK" },
                { href: "/how-to/download-install", label: "Installation Guide" },
                { href: "/royal-x-casino-for-pc", label: "Royal X Casino for PC" },
                { href: "/royal-x-casino-for-ios", label: "Royal X Casino for iOS" },
              ].map((link) => (
                <Link key={link.href} href={link.href}
                  className="flex items-center justify-between bg-gray-800/50 border border-gray-700 hover:border-yellow-400/50 rounded-xl px-5 py-3 text-gray-300 hover:text-yellow-400 transition-all text-sm font-medium">
                  {link.label}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
