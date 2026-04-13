import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, Phone, Globe, Heart, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { SITE_INFO } from "@/data/app";

export const metadata: Metadata = {
  title: "Responsible Gambling – Royal X Casino Guide",
  description: "Responsible gambling guide for Royal X Casino players in Pakistan. Learn to recognise problem gambling signs, set limits, and find help resources.",
  alternates: { canonical: `${SITE_INFO.url}/responsible-gambling` },
};

const WARNING_SIGNS = [
  "Spending more money than you can afford to lose",
  "Gambling to escape problems, stress, or negative emotions",
  "Lying to family or friends about how much you gamble",
  "Chasing losses — betting more after losing to try to win it back",
  "Neglecting work, school, family, or personal responsibilities",
  "Feeling anxious, irritable, or depressed when not gambling",
  "Borrowing money to gamble or to pay gambling-related debts",
  "Spending more time gambling than originally intended",
];

const SELF_HELP_TIPS = [
  { title: "Set a Strict Budget", desc: "Decide your maximum daily and monthly spending before you open the app. Never exceed it under any circumstances." },
  { title: "Set Time Limits", desc: "Limit your daily play sessions. Use a timer and stop when it ends, regardless of whether you are winning or losing." },
  { title: "Never Chase Losses", desc: "Accept that losses are part of the game. Increasing bets after losses almost always makes the situation worse." },
  { title: "Take Regular Breaks", desc: "Step away from the app regularly. A break helps you maintain perspective and avoid emotional decision-making." },
  { title: "Keep Gambling as Entertainment", desc: "Treat Royal X Casino as entertainment with a cost — not as a way to make money or solve financial problems." },
  { title: "Use In-App Limits", desc: "Royal X Casino allows you to set deposit and betting limits. Use these features to enforce your self-imposed budget." },
];

export default function ResponsibleGamblingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ name: "Responsible Gambling", href: "/responsible-gambling" }]} />

      {/* Age Banner */}
      <div className="bg-red-950/50 border border-red-900/50 rounded-xl p-5 mb-8 flex items-center gap-4">
        <AlertTriangle className="w-8 h-8 text-red-400 flex-shrink-0" />
        <div>
          <p className="font-bold text-red-400 text-lg">18+ Only</p>
          <p className="text-gray-300 text-sm">Royal X Casino is strictly for adults aged 18 years and older. If you are under 18, you must not use this platform.</p>
        </div>
      </div>

      <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
        <span className="text-yellow-400">Responsible</span> Gambling
      </h1>
      <p className="text-gray-400 leading-relaxed mb-10 max-w-2xl text-lg">
        Gambling should be fun and entertaining. If it starts to feel like a burden, a necessity, or a source of stress — that is a sign you need to stop and seek help. This page provides everything you need to play safely.
      </p>

      {/* Self-help tips */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-green-400" /> How to Gamble Responsibly
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SELF_HELP_TIPS.map((tip) => (
            <div key={tip.title} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <h3 className="font-bold text-yellow-400 mb-2">{tip.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Warning signs */}
      <div className="bg-amber-950/30 border border-amber-800/30 rounded-xl p-6 mb-12">
        <h2 className="text-xl font-bold text-amber-400 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6" /> Warning Signs of Problem Gambling
        </h2>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">
          If you recognise any of the following signs in yourself or someone you know, it may be time to take a break and seek professional support.
        </p>
        <ul className="space-y-2">
          {WARNING_SIGNS.map((sign) => (
            <li key={sign} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5">⚠</span>
              {sign}
            </li>
          ))}
        </ul>
      </div>

      {/* Help resources */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
          <Heart className="w-6 h-6 text-red-400" /> Help & Support Resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            { icon: Phone, label: "Umang Helpline Pakistan", contact: "0311-7786264", desc: "Mental health and addiction support helpline in Pakistan. Free and confidential." },
            { icon: Globe, label: "Gamblers Anonymous", contact: "www.gamblersanonymous.org", desc: "International fellowship for people who want to stop gambling. Online resources available." },
            { icon: Phone, label: "Rozan Counselling Helpline", contact: "051-2890505", desc: "Psychosocial support and counselling services in Pakistan." },
            { icon: Globe, label: "Befrienders Worldwide", contact: "www.befrienders.org", desc: "Emotional support for people in distress. Find a local centre in Pakistan." },
          ].map((resource) => (
            <div key={resource.label} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <resource.icon className="w-6 h-6 text-yellow-400 mb-3" />
              <h3 className="font-bold text-white mb-1">{resource.label}</h3>
              <p className="text-yellow-400 text-sm font-medium mb-2">{resource.contact}</p>
              <p className="text-gray-400 text-sm">{resource.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Take a break */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Need to Take a Break?</h2>
        <p className="text-gray-400 text-sm mb-4 max-w-md mx-auto">
          If you feel you need to stop or take a break from Royal X Casino, you can contact their support team to request a self-exclusion or account suspension.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 rounded-lg font-medium hover:bg-yellow-400/20 transition-all text-sm"
        >
          Contact Support for Self-Exclusion
        </Link>
      </div>
    </div>
  );
}
