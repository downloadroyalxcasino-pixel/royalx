import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SchemaScript from "@/components/seo/SchemaScript";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { faqSchema } from "@/lib/schema";
import { SITE_INFO } from "@/data/app";
import { HOMEPAGE_FAQS, DOWNLOAD_FAQS, BONUS_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Royal X Casino FAQ – Frequently Asked Questions Answered",
  description:
    "Find answers to the most common questions about Royal X Casino APK, download, safety, deposits, withdrawals, bonuses, and more. Full FAQ guide for Pakistani players.",
  alternates: { canonical: `${SITE_INFO.url}/faq` },
};

const EXTRA_FAQS = [
  {
    question: "What is the minimum deposit at Royal X Casino?",
    answer: "The minimum deposit amount at Royal X Casino depends on the payment method used. For Easypaisa and JazzCash, the minimum is typically a small amount suitable for new players. Check the app's Wallet section for current minimums as they may be updated.",
  },
  {
    question: "How long does withdrawal take at Royal X Casino?",
    answer: "Withdrawals at Royal X Casino typically take a few hours to process during business hours. The exact time depends on your chosen payment method. Easypaisa and JazzCash withdrawals are usually faster than bank transfers.",
  },
  {
    question: "Can I play Royal X Casino on PC?",
    answer: "Royal X Casino is designed for Android. You can play it on PC by using an Android emulator like BlueStacks or LDPlayer. Download the APK file, install the emulator, then install the APK inside the emulator to play on your computer.",
  },
  {
    question: "How do I change my Royal X Casino username?",
    answer: "Username changes may be limited after account creation. Contact the 24/7 customer support team via WhatsApp, Telegram, or Email and they will assist you with any account detail changes.",
  },
  {
    question: "What is the referral commission rate at Royal X Casino?",
    answer: "The referral commission rate is set by the platform and may change with promotions. Check the Referral section inside the app for the current rate. You earn for every successful registration and qualifying play from your referred friends.",
  },
  {
    question: "Is there a VIP programme at Royal X Casino?",
    answer: "Yes. Royal X Casino has a VIP programme that rewards high-activity players with exclusive bonuses, higher withdrawal limits, personalised service, and special event invitations. VIP status is earned automatically through consistent gameplay and high-volume activity.",
  },
];

const ALL_FAQS = [...HOMEPAGE_FAQS, ...DOWNLOAD_FAQS, ...BONUS_FAQS, ...EXTRA_FAQS];

export default function FaqPage() {
  return (
    <>
      <SchemaScript schema={faqSchema(ALL_FAQS)} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />

        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            <span className="text-yellow-400">Frequently</span> Asked Questions
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Everything you need to know about Royal X Casino — from downloading the APK and creating an account to bonuses, deposits, and withdrawals in Pakistan.
          </p>
        </div>

        {/* Category sections */}
        <div className="space-y-10 mb-12">
          {[
            { title: "General Questions", faqs: HOMEPAGE_FAQS },
            { title: "Download & Installation", faqs: DOWNLOAD_FAQS },
            { title: "Bonuses & Rewards", faqs: BONUS_FAQS },
            { title: "Account & Payments", faqs: EXTRA_FAQS },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-bold text-white mb-5 pb-3 border-b border-gray-800">
                <span className="text-yellow-400">{section.title.split(" ")[0]}</span> {section.title.split(" ").slice(1).join(" ")}
              </h2>
              <FaqAccordion faqs={section.faqs} />
            </div>
          ))}
        </div>

        {/* Still need help */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-10">
          <h2 className="font-bold text-white mb-2">Still Have a Question?</h2>
          <p className="text-gray-400 text-sm mb-4">
            The Royal X Casino support team is available 24/7 to help with any issues not covered here.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 rounded-lg text-sm font-medium hover:bg-yellow-400/20 transition-all">
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="text-center py-8 border-t border-gray-800">
          <h2 className="text-xl font-bold text-white mb-3">Ready to Start Playing?</h2>
          <p className="text-gray-400 text-sm mb-5">Download the app and get your welcome bonus today.</p>
          <DownloadButton size="md" />
        </div>
      </div>
    </>
  );
}
