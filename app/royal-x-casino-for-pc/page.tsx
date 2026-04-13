import type { Metadata } from "next";
import Link from "next/link";
import { Monitor, Download, CheckCircle, AlertTriangle, ChevronRight } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SchemaScript from "@/components/seo/SchemaScript";
import { breadcrumbSchema, howToSchema } from "@/lib/schema";
import { SITE_INFO } from "@/data/app";


export const metadata: Metadata = {
  title: "Royal X Casino for PC – Play on Windows & Mac with Emulator",
  description:
    "Learn how to download and play Royal X Casino on PC using an Android emulator. Step-by-step guide for Windows and Mac users in Pakistan.",
  alternates: { canonical: `${SITE_INFO.url}/royal-x-casino-for-pc` },
};

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Royal X Casino for PC", href: "/royal-x-casino-for-pc" },
];

const STEPS = [
  {
    title: "Download an Android Emulator",
    description:
      "First, download a trusted Android emulator for your PC. BlueStacks and LDPlayer are the most popular and reliable choices for Windows and Mac. Visit the official website of your chosen emulator and download the installer.",
  },
  {
    title: "Install the Emulator",
    description:
      "Run the downloaded installer file and follow the on-screen instructions to complete the installation. The emulator may take a few minutes to set up. Once installed, launch the emulator and complete the initial Android setup.",
  },
  {
    title: "Download Royal X Casino APK",
    description:
      "From the emulator's built-in browser or by visiting this site, download the Royal X Casino APK file (9MB). Make sure to download from the official source to get the latest genuine version.",
  },
  {
    title: "Install the APK in the Emulator",
    description:
      "Drag and drop the downloaded APK file into the emulator window, or use the emulator's APK installer option. The installation will complete in seconds and the Royal X Casino icon will appear on the emulator's home screen.",
  },
  {
    title: "Open Royal X Casino and Sign In",
    description:
      "Click the Royal X Casino icon inside the emulator to launch the app. Sign in with your existing account or create a new one. You can now enjoy all the games on your PC's large screen with full keyboard and mouse support.",
  },
];

const EMULATORS = [
  { name: "BlueStacks", platform: "Windows & Mac", rating: "Best Overall" },
  { name: "LDPlayer", platform: "Windows", rating: "Best Performance" },
  { name: "NoxPlayer", platform: "Windows & Mac", rating: "Lightweight" },
  { name: "MEmu Play", platform: "Windows", rating: "Good for Gaming" },
];

export default function RoyalXCasinoForPcPage() {
  const schema = howToSchema({
    title: "How to Play Royal X Casino on PC",
    description: "Step-by-step guide to download and play Royal X Casino on Windows or Mac using an Android emulator.",
    steps: STEPS.map((s) => ({ title: s.title, description: s.description })),
    tools: ["Windows or Mac PC", "Android Emulator (BlueStacks / LDPlayer)", "Stable Internet Connection"],
    supply: ["Royal X Casino APK File (9MB)"],
  });

  const bcSchema = breadcrumbSchema(
    breadcrumbs.map((b) => ({ name: b.name, url: `${SITE_INFO.url}${b.href}` }))
  );

  return (
    <>
      <SchemaScript schema={bcSchema} />
      <SchemaScript schema={schema} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-900 to-gray-950 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex items-center gap-3 mb-4 mt-4">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
              <Monitor className="w-6 h-6 text-black" />
            </div>
            <span className="text-yellow-400 font-semibold text-sm uppercase tracking-wide">PC Guide</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Royal X Casino for PC – <span className="text-yellow-400">Play on Windows & Mac</span>
          </h1>
          <p className="text-gray-400 leading-relaxed mb-6 max-w-2xl">
            Royal X Casino is an Android-only app, but you can easily enjoy it on your PC or laptop using a free Android emulator. Get a bigger screen experience, use your keyboard and mouse, and play all your favourite casino games from your desktop.
          </p>
          <DownloadButton size="md" label="Download Royal X Casino APK" />
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* What is an emulator */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">What is an Android Emulator?</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              An Android emulator is software that creates a virtual Android device on your PC or Mac. It lets you run any Android app — including Royal X Casino — directly on your computer without needing a physical Android phone. Emulators are completely free to download and use, and they run Royal X Casino smoothly on most modern PCs.
            </p>
            <p className="text-gray-400 leading-relaxed">
              The best emulators for gaming are <strong className="text-white">BlueStacks</strong> and <strong className="text-white">LDPlayer</strong>. Both are trusted by millions of users worldwide and work perfectly with Royal X Casino APK.
            </p>
          </div>

          {/* Recommended emulators */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Recommended Android Emulators for Royal X Casino</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EMULATORS.map((e) => (
                <div key={e.name} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5 hover:border-yellow-400/50 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-bold text-lg">{e.name}</span>
                    <span className="text-xs text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-2 py-0.5 rounded-full">{e.rating}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{e.platform}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Step by step */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">
              How to Install Royal X Casino on PC – <span className="text-yellow-400">Step by Step</span>
            </h2>
            <ol className="space-y-6">
              {STEPS.map((step, i) => (
                <li key={i} className="flex gap-5">
                  <div className="w-9 h-9 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black text-sm flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* System requirements */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-5">PC System Requirements</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ["Operating System", "Windows 7/8/10/11 or macOS 10.14+"],
                ["Processor", "Intel Core i3 or AMD equivalent (i5 recommended)"],
                ["RAM", "4GB minimum (8GB recommended)"],
                ["Storage", "10GB free disk space"],
                ["Graphics", "DirectX 11 compatible GPU"],
                ["Internet", "Stable broadband connection"],
              ].map(([label, value]) => (
                <div key={label} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                  <p className="text-gray-500 text-xs mb-1">{label}</p>
                  <p className="text-white font-medium text-sm">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-yellow-400/5 border border-yellow-400/20 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Tips for Best Performance on PC</h2>
            <ul className="space-y-3">
              {[
                "Allocate at least 4GB RAM and 4 CPU cores to the emulator in its settings for smooth gameplay.",
                "Enable Virtualization (VT-x / AMD-V) in your PC's BIOS for significantly faster emulator performance.",
                "Use a wired ethernet connection instead of Wi-Fi for the most stable experience.",
                "Keep your emulator updated to the latest version for best compatibility.",
                "Use BlueStacks Eco Mode to reduce CPU usage when playing for long sessions.",
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                  <CheckCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Note */}
          <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 flex gap-4">
            <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <p className="text-gray-400 text-sm leading-relaxed">
              Royal X Casino is officially built for Android. The PC experience via emulator works well but may occasionally differ slightly from the native mobile experience. Always download Royal X Casino APK from the official source to ensure you have the latest genuine version.
            </p>
          </div>

          {/* Related links */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Related Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/royal-x-casino-for-ios", label: "Royal X Casino for iOS" },
                { href: "/how-to/download-install", label: "How to Download & Install APK" },
                { href: "/how-to/sign-up", label: "How to Sign Up" },
                { href: "/download", label: "Download Latest APK" },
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
