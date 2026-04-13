export interface Bonus {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export const BONUSES: Bonus[] = [
  {
    id: "welcome",
    title: "Welcome Bonus",
    icon: "🎁",
    description: "Players at Royal X Casino App need to make an account first so that they can unlock all the games to win them. So, whenever anyone makes an account, they will get the welcome bonus which is also known as the new player bonus too.",
  },
  {
    id: "daily-login",
    title: "Daily Logins Bonus",
    icon: "📅",
    description: "Those users who play the games by logging in on regular basis will get the daily login bonus. This and welcome bonus allow the users to spend it on the games and in return will get paid if they win the game. So, no need to recharge your wallet to place the bets.",
  },
  {
    id: "referral",
    title: "Referral Reward",
    icon: "🔗",
    description: "Using the personal referral link users at Royal X Casino App will get a bonus for every successful link. This makes the earn daily rewards without playing the games and being a game agent.",
  },
  {
    id: "cashback",
    title: "Cashback Bonus",
    icon: "💰",
    description: "Here you will get to find so many games where you can apply for a cashback and by getting the approval you can claim for the cashback bonus.",
  },
  {
    id: "vip",
    title: "VIP Bonus",
    icon: "👑",
    description: "Those players who have got the high levels by their best performance scan get the VIP protocols and so many other perks.",
  },
  {
    id: "recharge-rebate",
    title: "Recharge Rebate",
    icon: "🔄",
    description: "If you will recharge your wallet then you will be given the recharge rebate which means some extra credits to use in your games. Its also known as the deposit bonus.",
  },
  {
    id: "in-app-purchase",
    title: "In-App Purchase Bonus",
    icon: "🛒",
    description: "By doing in-app purchases you will get some bonuses or discounts at this app.",
  },
  {
    id: "free-chips",
    title: "Free Chips and Coins",
    icon: "🪙",
    description: "For getting the free chips and coins you need to be one active player.",
  },
  {
    id: "seasonal",
    title: "Seasonal Promotions",
    icon: "🏆",
    description: "There will be so many live events or tournaments where you will get to participate in different slot games or free spins. By winning them you have the chance to make so many earnings without any investments.",
  },
  {
    id: "double",
    title: "Double Bonus",
    icon: "✌️",
    description: "This one is also another way to boost your income at Royal X Casino game. Yes by sharing your link on different social media platforms you can get a chance to have a double bonus.",
  },
];
