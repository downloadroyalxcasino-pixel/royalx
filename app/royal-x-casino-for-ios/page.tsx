import type { Metadata } from "next";
import Link from "next/link";
import { Apple, XCircle, CheckCircle, ChevronRight, AlertTriangle } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SchemaScript from "@/components/seo/SchemaScript";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SITE_INFO } from "@/data/app";

export const metadata: Metadata = {
  title: "Royal X Casino for iOS – Is It Available on iPhone & iPad?",
  description:
    "Find out if Royal X Casino is available for iOS. Learn the official answer and the best alternatives for iPhone and iPad users in Pakistan.",
  alternates: { canonical: `${SITE_INFO.url}/royal-x-casino-for-ios` },
};

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Royal X Casino for iOS", href: "/royal-x-casino-for-ios" },
];

const IOS_FAQS = [
  {
    question: "Is Royal X Casino available on the App Store?",
    answer: "No, Royal X Casino is not available on the Apple App Store. The app is exclusively developed for Android devices and is distributed as an APK file.",
  },
  {
    question: "Can I install Royal X Casino APK on iPhone?",
    answer: "No. APK files are the Android package format and cannot be installed on iOS (iPhone or iPad). iOS devices only run apps distributed through the App Store or TestFlight.",
  },
  {
    question: "Is there any workaround to play Royal X Casino on iOS?",
    answer: "There is no official or fully reliable method to run Royal X Casino on iOS. The best alternative for iOS users is to play on a PC using an Android emulator, or use an Android device.",
  },
  {
    question: "Will Royal X Casino release an iOS version?",
    answer: "There has been no official announcement about an iOS version of Royal X Casino. The app is currently Android-exclusive. We will update this page if that changes.",
  },
];

export default function RoyalXCasinoForIosPage() {
  const bcSchema = breadcrumbSchema(
    breadcrumbs.map((b) => ({ name: b.name, url: `${SITE_INFO.url}${b.href}` }))
  );

  return (
    <>
      <SchemaScript schema={bcSchema} />
      <SchemaScript schema={faqSchema(IOS_FAQS)} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-900 to-gray-950 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex items-center gap-3 mb-4 mt-4">
            <div className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center">
              <Apple className="w-6 h-6 text-gray-300" />
            </div>
            <span className="text-gray-400 font-semibold text-sm uppercase tracking-wide">iOS Guide</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Royal X Casino for iOS – <span className="text-yellow-400">iPhone & iPad Availability</span>
          </h1>
          <p className="text-gray-400 leading-relaxed max-w-2xl">
            Many iPhone and iPad users ask whether Royal X Casino is available for iOS. Here is the complete and honest answer, plus what you can do as an iOS user.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Verdict box */}
          <div className="bg-red-950/30 border border-red-800/60 rounded-2xl p-6 flex gap-5">
            <XCircle className="w-8 h-8 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="text-white font-bold text-lg mb-2">Royal X Casino is NOT available for iOS</h2>
              <p className="text-gray-400 leading-relaxed text-sm">
                Royal X Casino is an <strong className="text-white">Android-exclusive app</strong>. It is distributed as an APK file which only works on Android devices. It is not listed on the Apple App Store and there is no official iOS version available. APK files cannot be installed on iPhones or iPads under any standard method.
              </p>
            </div>
          </div>

          {/* Why */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Why is Royal X Casino Android Only?</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              Royal X Casino, like many online casino and earning apps, is distributed exclusively as an Android APK because Apple's App Store has strict policies against real-money gaming apps that are not from officially licensed operators. Publishing on iOS requires Apple developer approval and compliance with App Store gambling regulations in each country.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Android, on the other hand, allows users to install APK files from outside the Play Store — called sideloading — which makes it the preferred platform for apps like Royal X Casino.
            </p>
          </div>

          {/* What iOS users can do */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-5">What Can iOS Users Do?</h2>
            <div className="space-y-4">
              {[
                {
                  title: "Play on PC using an Android Emulator",
                  desc: "If you have a Windows or Mac computer, you can install a free Android emulator like BlueStacks and run Royal X Casino on your PC. This gives you a large-screen experience with full controls.",
                  link: { href: "/royal-x-casino-for-pc", label: "Read the PC guide" },
                },
                {
                  title: "Use an Android Device",
                  desc: "The most straightforward option is to download Royal X Casino on any Android smartphone or tablet. The app requires Android 4.0 or above and only takes 9MB of storage.",
                  link: { href: "/how-to/download-install", label: "Download & install guide" },
                },
                {
                  title: "Use an Android-powered Tablet",
                  desc: "Many affordable Android tablets work great with Royal X Casino. The larger screen provides an excellent gaming experience similar to an iPad.",
                  link: null,
                },
              ].map((option, i) => (
                <div key={i} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5 hover:border-yellow-400/30 transition-all">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">{option.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-2">{option.desc}</p>
                      {option.link && (
                        <Link href={option.link.href} className="text-yellow-400 hover:text-yellow-300 text-sm font-medium inline-flex items-center gap-1">
                          {option.link.label} <ChevronRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Warning */}
          <div className="bg-yellow-400/5 border border-yellow-400/20 rounded-xl p-5 flex gap-4">
            <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <p className="text-gray-400 text-sm leading-relaxed">
              <strong className="text-white">Warning:</strong> Be cautious of any third-party websites claiming to offer a Royal X Casino iOS version or an IPA file. These are not official and may contain malware or attempt to steal your account credentials. Always use the official APK from the source linked on this site.
            </p>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {IOS_FAQS.map((faq, i) => (
                <div key={i} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-2">{faq.question}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/5 border border-yellow-400/20 rounded-2xl p-6 text-center">
            <h2 className="text-xl font-bold text-white mb-2">Have an Android Device?</h2>
            <p className="text-gray-400 text-sm mb-5">Download Royal X Casino APK now and start playing in minutes.</p>
            <DownloadButton size="md" label="Download Royal X Casino APK" className="mx-auto" />
          </div>

          {/* Related links */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Related Pages</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { href: "/royal-x-casino-for-pc", label: "Royal X Casino for PC" },
                { href: "/how-to/download-install", label: "How to Download & Install" },
                { href: "/old-versions", label: "Royal X Casino Old Versions" },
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
