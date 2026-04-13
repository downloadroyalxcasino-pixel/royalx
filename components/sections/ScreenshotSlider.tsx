"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SCREENSHOTS = [
  { file: "royal-x-casino.webp", alt: "royal-x-casino", caption: "Royal X Casino" },
  { file: "royal-x-casino-interface.webp", alt: "royal-x-casino-interface", caption: "Royal X Casino Interface" },
  { file: "royal-x-casino-game.webp", alt: "royal-x-casino-game", caption: "Royal X Casino Game" },
  { file: "royal-x-casino-register.webp", alt: "royal-x-casino-register", caption: "Royal X Casino Register" },
  { file: "royal-x-casino-daily-bonus.webp", alt: "royal-x-casino-daily-bonus", caption: "Royal X Casino Daily Bonus" },
  { file: "royal-x-casino-cashpot.webp", alt: "royal-x-casino-cashpot", caption: "Royal X Casino Cashpot" },
  { file: "royal-x-casino-grab-coins.webp", alt: "royal-x-casino-grab-coins", caption: "Royal X Casino Grab Coins" },
  { file: "royal-x-casino-leaderboard.webp", alt: "royal-x-casino-leaderboard", caption: "Royal X Casino Leaderboard" },
  { file: "royal-x-casino-refer-and-earn.webp", alt: "royal-x-casino-refer-and-earn", caption: "Royal X Casino Refer and Earn" },
  { file: "royal-x-casino-share-and-earn.webp", alt: "royal-x-casino-share-and-earn", caption: "Royal X Casino Share and Earn" },
  { file: "royal-x-casino-deposit-money.webp", alt: "royal-x-casino-deposit-money", caption: "Royal X Casino Deposit Money" },
  { file: "royal-x-casino-withdraw-money.webp", alt: "royal-x-casino-withdraw-money", caption: "Royal X Casino Withdraw Money" },
];

const AUTO_PLAY_MS = 3500;

export default function ScreenshotSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Work out how many items are visible at the current viewport
  const getVisible = useCallback(() => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }, []);

  const [visible, setVisible] = useState(3);

  useEffect(() => {
    const update = () => setVisible(getVisible());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [getVisible]);

  const maxIndex = Math.max(0, SCREENSHOTS.length - visible);

  const scrollTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const item = track.children[index] as HTMLElement;
      if (!item) return;
      track.scrollTo({ left: item.offsetLeft, behavior: "smooth" });
      setActiveIndex(index);
    },
    []
  );

  const next = useCallback(() => {
    setActiveIndex((prev) => {
      const nextIdx = prev >= maxIndex ? 0 : prev + 1;
      scrollTo(nextIdx);
      return nextIdx;
    });
  }, [maxIndex, scrollTo]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => {
      const nextIdx = prev <= 0 ? maxIndex : prev - 1;
      scrollTo(nextIdx);
      return nextIdx;
    });
  }, [maxIndex, scrollTo]);

  // Auto-play
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, AUTO_PLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next, paused]);

  // Dot width class
  const dotClass = (i: number) =>
    i === activeIndex
      ? "w-6 h-2 bg-yellow-400 rounded-full transition-all duration-300"
      : "w-2 h-2 bg-gray-600 hover:bg-gray-400 rounded-full transition-all duration-300 cursor-pointer";

  return (
    <section className="py-16 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            <span className="text-yellow-400">App</span> Screenshots
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            See Royal X Casino in action — real screenshots from the app
          </p>
        </div>

        {/* Slider */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Prev */}
          <button
            onClick={prev}
            aria-label="Previous screenshot"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Track — overflow hidden + no scrollbar */}
          <div
            ref={trackRef}
            className="flex gap-3 overflow-x-hidden scroll-smooth"
          >
            {SCREENSHOTS.map((shot, i) => (
              <div
                key={shot.file}
                className={`flex-shrink-0 rounded-xl overflow-hidden border transition-colors bg-gray-900
                  ${activeIndex === i ? "border-yellow-400/60" : "border-gray-700"}
                  w-[90%] sm:w-[calc(50%-6px)] lg:w-[calc(33.333%-8px)]`}
              >
                {/* Landscape container — object-contain shows full image, no cropping */}
                <div className="relative aspect-video bg-gray-900">
                  <Image
                    src={`/${shot.file}`}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 48vw, 32vw"
                    className="object-contain"
                    priority={i < 3}
                  />
                </div>
                {/* Caption */}
                <div className="px-3 py-2 bg-gray-800/80 border-t border-gray-700">
                  <p className="text-xs text-gray-400 truncate text-center">{shot.caption}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Next */}
          <button
            onClick={next}
            aria-label="Next screenshot"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => { scrollTo(i); setPaused(false); }}
              aria-label={`Go to screenshot ${i + 1}`}
              className={dotClass(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
