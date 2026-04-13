import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SchemaScript from "@/components/seo/SchemaScript";
import FaqAccordion from "@/components/ui/FaqAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqSchema } from "@/lib/schema";
import { SITE_INFO } from "@/data/app";
import { BONUSES } from "@/data/bonuses";
import { BONUS_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Royal X Casino Bonuses & Rewards – Full List and How to Claim",
  description:
    "What are the Bonuses and Rewards offered at Royal X Casino? Complete list including welcome bonus, daily login, referral reward, cashback, VIP, recharge rebate and more.",
  alternates: { canonical: `${SITE_INFO.url}/bonuses` },
};

export default function BonusesPage() {
  return (
    <>
      <SchemaScript schema={faqSchema(BONUS_FAQS)} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs items={[{ name: "Bonuses", href: "/bonuses" }]} />

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-1.5 text-sm text-yellow-400 font-medium mb-4">
            <Gift className="w-4 h-4" />
            {BONUSES.length} Bonus Types Available
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            What are the <span className="text-yellow-400">Bonuses and Rewards</span> Offered at Royal X Casino?
          </h1>
          <p className="text-gray-400 max-w-3xl leading-relaxed">
            You must know how much bonuses and rewards are offered to its users at Royal X Casino which makes it a highly engaging gaming platform for its users. Here is the full list of those rewards and bonuses:
          </p>
        </div>

        {/* Bonus list */}
        <div className="space-y-5 mb-12">
          {BONUSES.map((bonus, i) => (
            <div
              key={bonus.id}
              id={bonus.id}
              className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-yellow-400/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl flex-shrink-0">{bonus.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-semibold text-gray-500 bg-gray-700 px-2 py-0.5 rounded-full">#{i + 1}</span>
                    <h2 className="text-xl font-bold text-white">{bonus.title}</h2>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{bonus.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick jump */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-10">
          <h2 className="font-bold text-white mb-4">Jump to Bonus</h2>
          <div className="flex flex-wrap gap-2">
            {BONUSES.map((bonus) => (
              <a
                key={bonus.id}
                href={`#${bonus.id}`}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 border border-gray-700 hover:border-yellow-400/50 hover:text-yellow-400 rounded-full text-sm text-gray-300 transition-all"
              >
                <span>{bonus.icon}</span>
                {bonus.title}
              </a>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <SectionHeading title="Bonus FAQs" />
          <FaqAccordion faqs={BONUS_FAQS} />
        </div>

        {/* Related links */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-10">
          <h2 className="text-lg font-bold text-white mb-4">Helpful Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { href: "/how-to/sign-up", label: "How to Sign Up and claim Welcome Bonus" },
              { href: "/games", label: "Browse games to use your bonus on" },
              { href: "/how-to/deposit", label: "How to Deposit for Recharge Rebate" },
              { href: "/how-to/withdraw", label: "How to Withdraw your winnings" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between text-sm text-gray-300 hover:text-yellow-400 bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 transition-all hover:border-yellow-400/30 group"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-yellow-400" />
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-10 border-t border-gray-800">
          <h2 className="text-2xl font-bold text-white mb-3">Start Claiming Bonuses Today</h2>
          <p className="text-gray-400 mb-6 text-sm">
            Download Royal X Casino APK, create a free account, and your welcome bonus is ready instantly.
          </p>
          <DownloadButton size="lg" />
        </div>
      </div>
    </>
  );
}
