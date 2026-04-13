import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Users, BookOpen, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { SITE_INFO, APP_INFO } from "@/data/app";

export const metadata: Metadata = {
  title: "About Us – Royal X Casino Guide",
  description: "Learn about the Royal X Casino guide website — our mission, editorial approach, and commitment to providing accurate, honest information for Pakistani players.",
  alternates: { canonical: `${SITE_INFO.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs items={[{ name: "About", href: "/about" }]} />

      <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
        About <span className="text-yellow-400">Royal X Casino</span> Guide
      </h1>
      <p className="text-gray-400 leading-relaxed mb-10 text-lg max-w-2xl">
        We are an independent guide and review website dedicated to Royal X Casino — helping Pakistani players download safely, understand the games, and play responsibly.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { icon: Shield, title: "Our Mission", color: "text-yellow-400", desc: "To provide accurate, up-to-date, and honest information about Royal X Casino so players can make informed decisions." },
          { icon: BookOpen, title: "Editorial Approach", color: "text-blue-400", desc: "All content is written with real player experience in mind. We test, verify and update information regularly." },
          { icon: Users, title: "Who We Help", color: "text-green-400", desc: "Pakistani players who want to understand the Royal X Casino app, its games, bonuses, and how to play safely." },
        ].map((item) => (
          <div key={item.title} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
            <item.icon className={`w-8 h-8 ${item.color} mb-3`} />
            <h2 className="font-bold text-white mb-2">{item.title}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="prose-casino space-y-6 mb-10">
        <h2>What This Website Covers</h2>
        <p>
          This website is a comprehensive guide for Royal X Casino — currently at version {APP_INFO.version}. We cover everything from how to safely download and install the APK, how to create an account, how to deposit and withdraw using Pakistani payment methods like Easypaisa and JazzCash, and how to understand all the bonus types.
        </p>
        <p>
          We also maintain detailed guides for all {APP_INFO.category} games on the platform with tips and strategies to help players improve their results.
        </p>

        <h2>Our Affiliate Disclosure</h2>
        <p>
          Some links on this website are affiliate or referral links. If you click one and make a deposit or register, we may earn a commission at no extra cost to you. This allows us to keep the site free and regularly updated. Our editorial content is never influenced by commercial arrangements — we only recommend what we genuinely believe is accurate and helpful.
        </p>

        <h2>Responsible Gambling Commitment</h2>
        <p>
          We are committed to promoting responsible gambling. All of our content includes age disclaimers (18+) and links to responsible gambling resources. We encourage all readers to set strict budgets, take regular breaks, and seek help if gambling is causing harm.
        </p>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 rounded-lg font-medium hover:bg-yellow-400/20 transition-all text-sm">
          Contact Us <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/responsible-gambling" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg font-medium hover:border-gray-600 transition-all text-sm">
          Responsible Gambling <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
