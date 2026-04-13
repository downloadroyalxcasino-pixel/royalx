"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import { GAMES, GAME_CATEGORIES, type GameCategory } from "@/data/games";

export default function GamesPage() {
  const [activeCategory, setActiveCategory] = useState<GameCategory | "All">("All");

  const filtered = activeCategory === "All" ? GAMES : GAMES.filter((g) => g.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="text-sm text-gray-400 mb-6">
        <Link href="/" className="hover:text-yellow-400">Home</Link>
        <span className="mx-2 text-gray-600">/</span>
        <span className="text-yellow-400">Games</span>
      </nav>

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
          <span className="text-yellow-400">All</span> Games at Royal X Casino
        </h1>
        <p className="text-gray-400 max-w-2xl leading-relaxed">
          Browse all {GAMES.length}+ casino games available at Royal X Casino. From classic card games like Teen Patti and Dragon Tiger to exciting slots, crash games, sports betting and arcade games.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {(["All", ...GAME_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as GameCategory | "All")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-yellow-400 text-black"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white border border-gray-700"
            }`}
          >
            {cat}
            {cat !== "All" && (
              <span className="ml-1.5 text-xs opacity-70">
                ({GAMES.filter((g) => g.category === cat).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Games grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-12">
        {filtered.map((game) => (
          <div
            key={game.slug}
            id={game.slug}
            className="bg-gray-800/60 border border-gray-700 rounded-xl p-5 hover:border-yellow-400/50 transition-all duration-200 group"
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="text-4xl">{game.emoji}</span>
              <div>
                <h2 className="font-bold text-white group-hover:text-yellow-400 transition-colors">{game.name}</h2>
                <span className="text-xs text-gray-500 bg-gray-700 px-2 py-0.5 rounded-full">{game.category}</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{game.description}</p>
          </div>
        ))}
      </div>

      {/* Featured games detail */}
      <div className="border-t border-gray-800 pt-12">
        <h2 className="text-2xl font-bold text-white mb-2">
          <span className="text-yellow-400">Featured</span> Game Guides
        </h2>
        <p className="text-gray-400 mb-8">In-depth information on Royal X Casino&apos;s most popular games</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GAMES.filter((g) => g.featured).map((game) => (
            <Link
              key={game.slug}
              href={`/games/${game.slug}`}
              className="flex items-center justify-between bg-gray-800/50 border border-gray-700 rounded-xl p-4 hover:border-yellow-400/50 hover:bg-gray-800 transition-all group"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{game.emoji}</span>
                <div>
                  <span className="font-semibold text-white group-hover:text-yellow-400 transition-colors">{game.name}</span>
                  <p className="text-xs text-gray-500">{game.category}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-yellow-400 transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center py-12 bg-gray-900 rounded-2xl border border-gray-800">
        <h2 className="text-2xl font-bold text-white mb-3">Play All These Games Now</h2>
        <p className="text-gray-400 mb-6">Download Royal X Casino APK and access {GAMES.length}+ games instantly.</p>
        <DownloadButton size="lg" />
      </div>
    </div>
  );
}
