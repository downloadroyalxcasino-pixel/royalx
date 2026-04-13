import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, ArrowRight } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { SITE_INFO } from "@/data/app";

export const metadata: Metadata = {
  title: "Royal X Casino Winning Tips & Tricks – Strategies for Real Cash",
  description:
    "What are the Winning Tricks at Royal X Casino? Learn all the tips and strategies to maximise earnings and improve your gameplay in Pakistan.",
  alternates: { canonical: `${SITE_INFO.url}/winning-tips` },
};

const WINNING_TRICKS = [
  "Go and get the Royal X Casino latest version so that you can enjoy all its updated features and games.",
  "Checkout your internet connection.",
  "You are new so go with the low betting games to learn about the betting tricks and choose the easy games first.",
  "You should have the idea of policies which are given by this app.",
  "Do participate in every event and live tournaments held here.",
  "Play all the games in peak time where their is high chance of winning them.",
  "Once you learn the game winning tricks then you must go with the high rewarding games.",
  "Learn from your game history and do not repeat the same mistake again.",
  "There should be a daily betting limit, and you must follow it.",
  "You should know when its time to stop and collection your earnings rather than chasing the lose.",
  "You must tackle your finances with full care.",
  "Watch the experts when they are playing the games so that you can pick the best game winning strategies and tactics.",
];

const HOW_TO_START = [
  {
    title: "Download the Royal X Casino App",
    desc: "First, you must get this app from its website and then complete all the important steps involved in its installation.",
  },
  {
    title: "Register yourself",
    desc: "Then make an account and bind your email to it.",
  },
  {
    title: "Log In and start playing",
    desc: "Use the log in details and then get inside the app to navigate all the menus. You will get to know where the game gallery is so go and choose your bets match.",
  },
  {
    title: "Claim for the bonuses",
    desc: "Now when you will win the game next step is to claim for the bonus.",
  },
  {
    title: "Cash-Out your winnings",
    desc: "Transfer the money to your bank account or digital wallets so that you can withdraw them from it.",
  },
];

export default function WinningTipsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ name: "Winning Tips", href: "/winning-tips" }]} />

      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-1.5 text-sm text-yellow-400 font-medium mb-4">
          <Trophy className="w-4 h-4" />
          Winning Tricks & Strategies
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
          What are the <span className="text-yellow-400">Winning Tricks</span> at Royal X Casino?
        </h1>
      </div>

      {/* Tricks list */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-12">
        <ul className="space-y-4">
          {WINNING_TRICKS.map((trick, i) => (
            <li key={i} className="flex items-start gap-4 text-gray-300">
              <span className="w-8 h-8 bg-yellow-400 rounded-full text-black text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span className="leading-relaxed">{trick}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* How to Start Playing */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">
          How to <span className="text-yellow-400">Start Playing</span> at Royal X Casino?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {HOW_TO_START.map((item, i) => (
            <div key={i} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black text-sm mb-3">
                {i + 1}
              </div>
              <h3 className="font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-10">
        <h2 className="text-lg font-bold text-white mb-4">Learn More</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { href: "/games", label: "Browse All Games" },
            { href: "/bonuses", label: "All Bonus Types" },
            { href: "/how-to/deposit", label: "How to Deposit" },
            { href: "/how-to/withdraw", label: "How to Withdraw" },
            { href: "/faq", label: "Frequently Asked Questions" },
            { href: "/responsible-gambling", label: "Play Responsibly" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between text-sm text-gray-300 hover:text-yellow-400 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 transition-all hover:border-yellow-400/30 group"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-yellow-400" />
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-10 border-t border-gray-800">
        <h2 className="text-2xl font-bold text-white mb-2">
          Download Royal X Casino APK file and enjoy the winning streak by becoming one pro player.
        </h2>
        <p className="text-yellow-400 font-bold text-lg mb-6">Good Luck!</p>
        <DownloadButton size="lg" />
        <p className="text-xs text-gray-600 mt-4">18+ Only. Set a budget and play responsibly.</p>
      </div>
    </div>
  );
}
