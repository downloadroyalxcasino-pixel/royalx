import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ChevronRight } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SchemaScript from "@/components/seo/SchemaScript";
import { articleSchema } from "@/lib/schema";
import { SITE_INFO } from "@/data/app";
import { GAMES } from "@/data/games";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GAMES.filter((g) => g.featured).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = GAMES.find((g) => g.slug === slug);
  if (!game) return {};
  return {
    title: `${game.name} at Royal X Casino – How to Play & Win`,
    description: `Learn how to play ${game.name} at Royal X Casino. Tips, rules and winning strategies for one of Pakistan's favourite ${game.category.toLowerCase()} games.`,
    alternates: { canonical: `${SITE_INFO.url}/games/${slug}` },
  };
}

const GAME_TIPS: Record<string, string[]> = {
  "teen-patti": [
    "Start with the minimum bet to understand the table dynamics before increasing stakes.",
    "Playing blind (without looking at cards) forces psychological pressure on opponents.",
    "Learn to read betting patterns — aggressive betting often signals strong hands.",
    "Set a session limit and stick to it. Walk away when you reach your target.",
  ],
  "dragon-tiger": [
    "Bet on Dragon or Tiger equally — both have almost identical 50/50 odds.",
    "Avoid the Tie bet — it pays 8x but carries a much higher house edge.",
    "Keep bets consistent rather than chasing losses with larger bets.",
    "This game is fast-paced — set a time limit as well as a budget limit.",
  ],
  "mines": [
    "Start with fewer mines (e.g., 3) for safer, more consistent small wins.",
    "Cash out at 2x–3x instead of pushing for huge multipliers — greed usually ends badly.",
    "Every tile pick is independent — there is no pattern to predict mine positions.",
    "Use the Auto cashout feature at a set multiplier to remove emotional decision-making.",
  ],
  "crash": [
    "Set a fixed cashout target (e.g., 1.5x–2x) before each round and stick to it.",
    "Never increase your bet after a loss trying to recover — it accelerates losses.",
    "The game can crash at 1.00x. Always assume it can crash at any moment.",
    "Small consistent wins beat chasing rare 10x+ multipliers over a session.",
  ],
  "baccarat": [
    "Bet on Banker — it has the lowest house edge at around 1.06%.",
    "Avoid the Tie bet regardless of how tempting the payout looks.",
    "Set a strict stop-loss limit and leave the table when you hit it.",
    "Baccarat is a game of luck — no strategy changes the fundamental odds.",
  ],
  "blackjack": [
    "Learn basic strategy — it reduces the house edge to under 0.5%.",
    "Always split Aces and 8s, never split 10s or 5s.",
    "Double down on 11 when the dealer shows 2–10.",
    "Never take insurance — it is a side bet with poor odds.",
  ],
  "fortune-rummy": [
    "Prioritise completing pure sequences first — they are required in most rummy variants.",
    "Discard high-value cards early if they are not part of a sequence or set.",
    "Watch which cards opponents pick from the discard pile to guess their hand.",
    "Use jokers strategically to complete the most valuable sets.",
  ],
};

export default async function GameDetailPage({ params }: Props) {
  const { slug } = await params;
  const game = GAMES.find((g) => g.slug === slug && g.featured);
  if (!game) notFound();

  const tips = GAME_TIPS[slug] ?? [
    "Practice in the free demo mode before placing real bets.",
    "Set a strict budget before you start and stop when you reach it.",
    "Learn all the rules of the game before wagering real money.",
    "Take breaks during long sessions to keep decision-making sharp.",
  ];

  const relatedGames = GAMES.filter((g) => g.featured && g.slug !== slug && g.category === game.category).slice(0, 3);

  return (
    <>
      <SchemaScript
        schema={articleSchema({
          title: `${game.name} at Royal X Casino`,
          description: game.description,
          url: `${SITE_INFO.url}/games/${slug}`,
          datePublished: "2026-04-01",
          dateModified: new Date().toISOString().split("T")[0],
        })}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[
            { name: "Games", href: "/games" },
            { name: game.name, href: `/games/${slug}` },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-6xl">{game.emoji}</span>
                <div>
                  <h1 className="text-3xl font-extrabold text-white">{game.name}</h1>
                  <span className="text-sm text-gray-500 bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
                    {game.category}
                  </span>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed text-lg">{game.description}</p>
            </div>

            {/* How to play */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
              <h2 className="text-xl font-bold text-yellow-400 mb-4">How to Play {game.name} at Royal X Casino</h2>
              <div className="text-gray-300 leading-relaxed space-y-3">
                <p>
                  {game.name} is one of the most popular {game.category.toLowerCase()} games on the Royal X Casino platform. To start playing, you first need to download the Royal X Casino APK, create a free account, and deposit credits to your wallet using Easypaisa or JazzCash.
                </p>
                <p>
                  Once inside the app, navigate to the {game.category} section from the game gallery and select {game.name}. You can also use the search function to find it instantly. The game loads quickly and is fully optimised for Android mobile devices.
                </p>
                <p>
                  New players are strongly advised to start with the minimum bet amount to understand the game mechanics before increasing stakes. Royal X Casino also provides practice modes for many games where you can play without risking real credits.
                </p>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gray-800/50 border border-green-900/30 rounded-xl p-6 mb-6">
              <h2 className="text-xl font-bold text-white mb-4">Winning Tips for {game.name}</h2>
              <ul className="space-y-3">
                {tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <span className="w-6 h-6 bg-yellow-400 rounded-full text-black text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 rounded-xl p-6 text-center">
              <h2 className="text-xl font-bold text-white mb-2">Play {game.name} Now</h2>
              <p className="text-gray-400 text-sm mb-5">Download the app, create an account and start playing {game.name} for real cash.</p>
              <DownloadButton size="md" />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            {/* Related games */}
            {relatedGames.length > 0 && (
              <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
                <h3 className="font-bold text-white mb-4">Related {game.category} Games</h3>
                <div className="space-y-3">
                  {relatedGames.map((rg) => (
                    <Link
                      key={rg.slug}
                      href={`/games/${rg.slug}`}
                      className="flex items-center justify-between text-sm group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{rg.emoji}</span>
                        <span className="text-gray-300 group-hover:text-yellow-400 transition-colors">{rg.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-yellow-400" />
                    </Link>
                  ))}
                </div>
                <Link href="/games" className="text-yellow-400 hover:text-yellow-300 text-sm mt-4 block">
                  View all games →
                </Link>
              </div>
            )}

            {/* Quick links */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <h3 className="font-bold text-white mb-4">Get Started</h3>
              <div className="space-y-2">
                {[
                  { href: "/download", label: "Download APK", icon: Download },
                  { href: "/how-to/sign-up", label: "Create Account" },
                  { href: "/how-to/deposit", label: "How to Deposit" },
                  { href: "/bonuses", label: "Claim Bonuses" },
                  { href: "/winning-tips", label: "Winning Tips" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between text-sm text-gray-300 hover:text-yellow-400 py-1 transition-colors group"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-yellow-400" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-8">
          <Link href="/games" className="inline-flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to All Games
          </Link>
        </div>
      </div>
    </>
  );
}
