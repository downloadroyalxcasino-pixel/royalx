export type GameCategory = "Cards" | "Slots" | "Crash" | "Arcade" | "Sports" | "Live" | "Lottery";

export interface Game {
  name: string;
  slug: string;
  category: GameCategory;
  description: string;
  featured?: boolean;
  emoji: string;
}

export const GAMES: Game[] = [
  { name: "Teen Patti", slug: "teen-patti", category: "Cards", emoji: "🃏", featured: true, description: "Classic South Asian card game. Bet, bluff and beat opponents to win big in this iconic 3-card game." },
  { name: "Dragon Tiger", slug: "dragon-tiger", category: "Cards", emoji: "🐉", featured: true, description: "Predict whether the Dragon or Tiger card wins in this fast-paced, simple card game popular in Pakistan." },
  { name: "Baccarat", slug: "baccarat", category: "Cards", emoji: "🎴", featured: true, description: "Bet on Player or Banker in one of the most classic casino card games with near-50/50 odds." },
  { name: "Blackjack", slug: "blackjack", category: "Cards", emoji: "♠️", featured: true, description: "Hit, stand or double down to reach 21 without going bust in the world's most popular casino card game." },
  { name: "Rummy", slug: "fortune-rummy", category: "Cards", emoji: "🀄", featured: true, description: "Fortune Rummy combines skill and luck. Meld your cards faster than opponents to claim the prize pot." },
  { name: "Mines", slug: "mines", category: "Crash", emoji: "💣", featured: true, description: "Pick tiles to reveal gems and avoid mines. The longer you go without hitting a mine, the bigger your multiplier." },
  { name: "Crash", slug: "crash", category: "Crash", emoji: "📈", featured: true, description: "Watch the multiplier rise and cash out before the crash. The highest risk, highest reward game on the platform." },
  { name: "Variation", slug: "variation", category: "Cards", emoji: "🎲", description: "An exciting variant card game with multiple betting options and fast rounds." },
  { name: "Hilo", slug: "hilo", category: "Cards", emoji: "↕️", description: "Guess whether the next card is higher or lower. Simple rules, strategic depth, and instant payouts." },
  { name: "Roulette", slug: "roulette", category: "Live", emoji: "🎡", description: "Bet on numbers, colours or sections and watch the wheel spin in this casino classic." },
  { name: "Sicbo", slug: "sicbo", category: "Live", emoji: "🎰", description: "Ancient Chinese dice game. Bet on the outcome of three dice for multiple winning combinations." },
  { name: "Sweet Bonanza", slug: "sweet-bonanza", category: "Slots", emoji: "🍭", description: "A colourful candy-themed slot with tumble mechanics and free spins that can multiply winnings massively." },
  { name: "Starlight Princess", slug: "starlight-princess", category: "Slots", emoji: "⭐", description: "Anime-themed slot from Pragmatic Play with a multiplier win mechanic and high volatility." },
  { name: "Spinanga", slug: "spinanga", category: "Slots", emoji: "🌀", description: "High-action slot with special spin features and jackpot rounds." },
  { name: "Le Bandit", slug: "le-bandit", category: "Slots", emoji: "🤠", description: "Wild West themed slot with hold-and-spin bonus rounds and multiple jackpot tiers." },
  { name: "Mammoth Diamond", slug: "mammoth-diamond", category: "Slots", emoji: "💎", description: "Prehistoric-themed slot featuring wilds, free spins and a massive diamond jackpot." },
  { name: "Moon of Ra", slug: "moon-of-ra", category: "Slots", emoji: "🌙", description: "Egyptian-themed slot with free spins, expanding wilds and multiplied payouts." },
  { name: "5 Dragons", slug: "5-dragons", category: "Slots", emoji: "🐲", description: "Classic Asian-themed slot with five dragon symbols that trigger massive free spin bonuses." },
  { name: "Penguin Quest", slug: "penguin-quest", category: "Slots", emoji: "🐧", description: "Fun adventure slot featuring cute penguins, mystery wilds and free game rounds." },
  { name: "Sizzling Eggs", slug: "sizzling-eggs", category: "Slots", emoji: "🍳", description: "Classic fruit-slot style game with sizzling egg wilds and a hot jackpot feature." },
  { name: "Bandidos Bang", slug: "bandidos-bang", category: "Slots", emoji: "💥", description: "Action-packed bandit-themed slot with scatter wins and explosive bonus rounds." },
  { name: "Dinosaur Tycoon", slug: "dinosaur-tycoon", category: "Arcade", emoji: "🦕", description: "Build your dinosaur empire and earn rewards in this unique arcade game." },
  { name: "Fishing", slug: "fishing", category: "Arcade", emoji: "🎣", description: "Shoot and catch different fish species to earn coins. Bigger fish means bigger rewards." },
  { name: "Quick Ludo", slug: "quick-ludo", category: "Arcade", emoji: "🎯", description: "Fast-paced multiplayer Ludo with real cash prizes. Roll the dice, race your pieces and win." },
  { name: "Cricket Battle", slug: "cricket-battle", category: "Sports", emoji: "🏏", description: "Pakistan's favourite sport in casino form. Predict outcomes and win big on every delivery." },
  { name: "Jhandi Munda", slug: "jhandi-munda", category: "Sports", emoji: "🎪", description: "Traditional South Asian dice game featuring six symbol faces. Bet on symbols and win multiplied returns." },
  { name: "7Up 7Down", slug: "7up-7down", category: "Cards", emoji: "🎰", description: "Bet on whether the sum of two dice will be above 7, below 7, or exactly 7." },
  { name: "Benz BMW", slug: "benz-bmw", category: "Cards", emoji: "🚗", description: "Card-based prediction game with luxury car theme and fast round times." },
  { name: "Toss A Coin", slug: "toss-a-coin", category: "Crash", emoji: "🪙", description: "Classic heads or tails with multiplier mechanics. Simplest game, instant results." },
  { name: "Duo Cal", slug: "duo-cal", category: "Cards", emoji: "🧮", description: "Two-player calculation card game with real money wagering." },
  { name: "Dork Unit", slug: "dork-unit", category: "Arcade", emoji: "🤖", description: "Arcade-style battle game with power-ups and betting rounds." },
  { name: "Mental", slug: "mental", category: "Cards", emoji: "🧠", description: "A strategic card game requiring quick mental calculations to beat opponents." },
  { name: "Mythical Animals", slug: "mythical-animals", category: "Slots", emoji: "🦄", description: "Fantasy-themed slot featuring unicorns, phoenixes and dragons with big multiplier wins." },
  { name: "E-Games", slug: "e-games", category: "Arcade", emoji: "🕹️", description: "A collection of electronic mini-games with instant win mechanics." },
];

export const GAME_CATEGORIES: GameCategory[] = ["Cards", "Slots", "Crash", "Arcade", "Sports", "Live", "Lottery"];

export const FEATURED_GAMES = GAMES.filter((g) => g.featured);
