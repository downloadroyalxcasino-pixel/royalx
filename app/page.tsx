import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Star, Download, Shield, Smartphone, Zap, Users, Trophy,
  Gift, RefreshCw, MessageCircle, Settings, Lock, Wifi,
  ChevronRight, CheckCircle, XCircle, ArrowRight,
} from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import ScreenshotSlider from "@/components/sections/ScreenshotSlider";
import FaqAccordion from "@/components/ui/FaqAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import SchemaScript from "@/components/seo/SchemaScript";
import { softwareApplicationSchema, organizationSchema, faqSchema, websiteSchema } from "@/lib/schema";
import { APP_INFO, SITE_INFO } from "@/data/app";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { GAMES } from "@/data/games";
import { BONUSES } from "@/data/bonuses";

export const metadata: Metadata = {
  title: "Royal X Casino Pakistan | Online Download Official Game APK",
  description:
    "Download Royal X Casino APK V2.54.1 for Android. Play casino games, earn real cash, withdraw via Easypaisa & JazzCash. Safe, secure and trusted in Pakistan.",
  alternates: { canonical: SITE_INFO.url },
};

const FEATURES = [
  {
    icon: Smartphone,
    number: "1",
    title: "Easy but highly engaging user-interface",
    desc: "For beginners its not going to be a rocket science to use any of the things at this app. As its easy, simple and a very reliable user-interface allows everyone to try out their inner gaming skills by using the app. You guys can see the easy guidelines and buttons that will help you to do the navigation without getting any kind of assistance from anyone.",
  },
  {
    icon: Trophy,
    number: "2",
    title: "A wide range of games",
    desc: "Royal X Casino is bringing the most thrilling and exciting gameplay environment by providing all the latest casino style and live sport betting games on a single platform. You guys can have cards, mines, slots, lottery, variation, roulette, rummy, sports and casino style games. Teen Patti and dragon tiger are also added in the game gallery.",
  },
  {
    icon: Gift,
    number: "3",
    title: "Opportunities to make real cash",
    desc: "Those who were looking for any online earning source and that too must be a secure platform then here it is at Royal X Casino APK. Providing its users with multiple means to generate a good source of earning for themselves in their free time.",
  },
  {
    icon: Zap,
    number: "4",
    title: "Highly engaging visual layouts",
    desc: "The app has modern graphic visuals with latest 3D animations and highly engaging gaming avatars. Even the sound effects at this app are very fine and mesmerizing for the users to enjoy the best gameplay experience at this atmosphere.",
  },
  {
    icon: Shield,
    number: "5",
    title: "Secure and reliable money transaction",
    desc: "You are going to deposit credits at Royal X Casino App so that you can play the betting and casino games. And reaching the daily limit you must withdraw your earnings too so for all this you need to hold a valid account and payment system. This one supports the local e-wallets that include the Easypaisa or JazzCash and local bank transfers too. All of them are safe and secure with the verification procedures.",
  },
  {
    icon: Settings,
    number: "6",
    title: "Personalise setting menu",
    desc: "You can do any kind of changes by adding a good sound in the background, design your own game characters, change the themes and then managing the colour palette. All this can be done through the personalise settings menu.",
  },
  {
    icon: Star,
    number: "7",
    title: "Daily unlimited bonuses",
    desc: "Win unlimited number of bonuses and rewards at Royal X Casino App by its daily, weekly and monthly offers. You guys can win any game, get the daily bonus or become part of different live events so that you can claim for the bonus.",
  },
  {
    icon: Users,
    number: "8",
    title: "Multiple language support",
    desc: "Mostly it becomes very difficult to understand things at this app if you have trouble understanding different languages. But here you can just use the translator and get to know all the things easily.",
  },
  {
    icon: Wifi,
    number: "9",
    title: "Free practise mode",
    desc: "The app allows its users to do practise sessions in your free time even though if you do not have any internet connection.",
  },
  {
    icon: RefreshCw,
    number: "10",
    title: "Quick updating system",
    desc: "Quickly updating system allows the users to have all the latest features, games, bonuses and different perks so all these make the gameplay time at this app perfectly interesting.",
  },
  {
    icon: Users,
    number: "11",
    title: "Multiple game modes",
    desc: "There are three game modes at Royal X Casino game i.e. single, multiple and in partners. So, choose any of them which you guys prefer to and enjoy an unending gaming fun.",
  },
  {
    icon: Lock,
    number: "12",
    title: "Safe and fair gameplay policies",
    desc: "The rules and game policies at this app will always depend on the players performance. Transparent outcomes of all the games make the user confident to play more games and earn more.",
  },
  {
    icon: Download,
    number: "13",
    title: "Lightweight APK file",
    desc: "Royal X Casino download is a very lightweight mobile app that can be installed on any of mid-range Android devices. So, with high performing game software this app has got everything that users were always looking for.",
  },
  {
    icon: Gift,
    number: "14",
    title: "Free to download and sign up",
    desc: "Users here can get this app for free and then make an account to start their earnings at this app.",
  },
  {
    icon: ChevronRight,
    number: "15",
    title: "Referral link earning",
    desc: "Use your personal referral link and start generating real cash by every successful click. This is the most perfect and quick way to make money at this app.",
  },
  {
    icon: MessageCircle,
    number: "16",
    title: "24/7 customer support",
    desc: "Users face any kind of query or a technical issue which they don't know how to fix, then the team is here which is offering its services 24/7.",
  },
];

const PROS = [
  "Easy to play games and simple interface to use",
  "Highly engaging and unlimited bonuses",
  "Free of ads, bugs and useless cookies",
  "Real time updating menu",
  "Premium highly performing features",
  "Real cash earning platform",
  "Live chat to get socialise",
];

const CONS = [
  "Huge game collection makes it difficult to master all of them at once",
  "Not on google store",
  "No legal help is provided",
  "Betting is always a risky thing",
  "You need an internet all the time",
  "Games aren't free at this app",
  "There is an age limit to play the games",
];

const DOWNLOAD_STEPS = [
  { step: "1", title: "Go to Official Website", desc: "Open the Royal X Casino official website where you will land on the homepage. As it's important to have this app from here so that you can get its latest version and genuine file setup." },
  { step: "2", title: "Click on the Button", desc: "There you will find a button or link titled as Download. So click on it and then the procedure will start soon." },
  { step: "3", title: "Wait for the Procedure", desc: "You must patiently wait for the completion of this app's download and now here you are done with this first setup-process." },
  { step: "4", title: "Get into your File Manager", desc: "Go and find this new APK file there in your Downloads Folder inside the File Manager." },
  { step: "5", title: "Initiate the Installation", desc: "Now click on the file and then you can see the Installation take place within seconds." },
  { step: "6", title: "Create a Shortcut", desc: "Once the installation is completed you can see the complete file setup there. So better to create a shortcut to this app on your device home screen." },
];

const SIGNUP_STEPS = [
  "Open the Royal X Casino App on your Android devices.",
  "Then there you will see a button tagged as Sign-Up/Register, so go and choose any of them.",
  "Now enter your Name, Email and Mobile Number which must be active.",
  "Then you will get an OTP which is needed so that you can complete your Account Verification procedure.",
  "Now its time to think of any good username must be unique and not already taken.",
  "Then a password with some good characters and digits in it.",
  "Lastly you need to re-check all this data carefully so that there should not be any mistake.",
  "Click on the Submit button and wait.",
  "Then go close this app and re-open it again.",
  "Now enter your new credentials and log into the app to kickstart your game journey at this app.",
];

const POPULARITY_REASONS = [
  "The app is total free to download, sign-up and use.",
  "It has the most simply designed user-interface.",
  "Unlimited bonuses are offered to its users here.",
  "It provides a safe and secure gameplay environment.",
  "Compatible to any simple device.",
  "Reliable and secure transactions are carried out at this app.",
];

const HOW_TO_PLAY_STEPS = [
  { title: "Download the Royal X Casino App", desc: "First, you must get this app from its website and then complete all the important steps involved in its installation." },
  { title: "Register yourself", desc: "Then make an account and bind your email to it." },
  { title: "Log In and start playing", desc: "Use the log in details and then get inside the app to navigate all the menus. You will get to know where the game gallery is so go and choose your bets match." },
  { title: "Claim for the bonuses", desc: "Now when you will win the game next step is to claim for the bonus." },
  { title: "Cash-Out your winnings", desc: "Transfer the money to your bank account or digital wallets so that you can withdraw them from it." },
];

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

export default function HomePage() {
  return (
    <>
      <SchemaScript schema={softwareApplicationSchema()} />
      <SchemaScript schema={organizationSchema()} />
      <SchemaScript schema={websiteSchema()} />
      <SchemaScript schema={faqSchema(HOMEPAGE_FAQS)} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-gray-900 to-gray-950 py-16 md:py-24">
        {/* Background radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-transparent to-transparent pointer-events-none" />
        {/* Decorative floating orbs */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" style={{ animation: "floatY 7s ease-in-out infinite" }} />
        <div className="absolute bottom-0 right-10 w-56 h-56 bg-yellow-400/5 rounded-full blur-2xl pointer-events-none" style={{ animation: "floatY 9s ease-in-out 1.5s infinite" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="hero-badge inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-1.5 text-sm text-yellow-400 font-medium mb-6">
                <Zap className="w-4 h-4" />
                Latest Version {APP_INFO.version} Available
              </div>
              <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-3">
                Royal <span className="text-yellow-400">X</span> Casino | Download APK Latest Version 2026 for Android
              </h1>
              <p className="hero-subtitle text-xl text-yellow-400 font-semibold mb-4">Latest APK Version | Casino Games</p>
              <p className="hero-desc text-gray-400 max-w-xl leading-relaxed mb-8">
                Royal X Casino is known for its highly processing gameplay performance and its latest game collection. The app has one of the highly working interfaces which is so easy to use and at the same time very engaging.
              </p>
              {/* Rating */}
              <div className="hero-rating flex items-center gap-3 justify-center lg:justify-start mb-8">
                <div className="flex">
                  {[1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star className="w-5 h-5 fill-yellow-400/50 text-yellow-400" />
                </div>
                <span className="text-yellow-400 font-bold">{APP_INFO.rating}/5</span>
                <span className="text-gray-500 text-sm">({APP_INFO.downloads} Downloads)</span>
              </div>
              <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <DownloadButton size="lg" />
                <Link
                  href="/games"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-gray-700 text-gray-300 hover:border-yellow-400 hover:text-yellow-400 rounded-lg font-semibold transition-all duration-200"
                >
                  View All Games
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Hero APK Image */}
            <div className="hero-image w-full lg:w-auto flex-shrink-0">
              <div className="hero-img-wrap relative rounded-[2rem] overflow-hidden border border-yellow-400/30 shadow-2xl shadow-yellow-400/15">
                <Image
                  src="/royal-x-casino-apk.webp"
                  alt="Royal X Casino APK Download"
                  width={380}
                  height={380}
                  className="w-full lg:w-[380px] object-cover"
                  priority
                />
                {/* Subtle inner highlight */}
                <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/5 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO PARAGRAPHS */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5 text-gray-300 leading-relaxed">
            <p>
              Royal X Casino is known for its highly processing gameplay performance and its latest game collection. The app has one of the highly working interfaces which is so easy to use and at the same time very engaging. Developers have worked in a very creative way that the navigation is made easy, simple and highly engaging. The graphics visuals and 3D animation add more aesthetic to this app.
            </p>
            <p>
              We see how difficult it is to find one perfectly secure and safe gaming app now a days. As the mushroom growth has made it difficult that which one is going to be the best choice. So, it&apos;s very important to know all about the app right before you start owning that. Royal X Casino has flourished one of the safe, secure and highly engaging online gaming platforms for millions of users.
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-10 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Text */}
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                An Introduction –– <span className="text-yellow-400">What is Royal X Casino?</span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  One of the powerful gaming platforms you could ever find is here with more games, features, bonuses and highly performing game software. Royal X Casino has become the talk of the town with its unique and very basically designed user-interface, secure transactions, fair gameplay policy, unlimited bonuses and customise menu. With latest cards, mines, variation, slots, poker, casino. E-games and the arcade games are here so that users can go with their favourite ones.
                </p>
                <p>
                  Royal X Casino App is offering its users multiple ways to make an online earning by making real cash here. Yes, winning the bonuses and rewards, then withdrawing them by using any local e-wallet or bank account. All these procedures are very fast, easy and secure. The app keeps its user&apos;s data and earnings safe by its latest SSL encryption. All this gives a feeling of peace and safety that users can fully focus on their games to win them.
                </p>
                <p>
                  Royal X Casino APK file is a lightweight setup which can easily be downloaded on any of the Android devices. Just make sure that while getting the app the internet connection must be strong and stable that there should not be any kind of interruption. With the simplest navigation everyone will be able to explore this app and know all about it.
                </p>
                <p>
                  It&apos;s important to know all about the app so that you can get familiar with its policies, rules and guidelines. Let&apos;s get to know all about the app and its attributes here in this detailed article.
                </p>
              </div>
            </div>

            {/* App Info Card */}
            <div className="w-full lg:w-80 flex-shrink-0">
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 backdrop-blur-sm sticky top-24">
                <h3 className="text-lg font-bold text-yellow-400 mb-4 text-center">App Information</h3>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-700">
                    {[
                      ["App Name", "Royal X Casino"],
                      ["Category", "Cards, Game"],
                      ["Size", "9MB"],
                      ["Version", "V2.54.1"],
                      ["Gaming language", "English/Urdu"],
                      ["Ratings", "4.5/5"],
                      ["Requirements", "Android 4.0 & Up"],
                      ["Downloads", "1000K+"],
                    ].map(([label, value]) => (
                      <tr key={label} className="text-gray-400">
                        <td className="py-2.5 pr-4 font-medium text-gray-300 whitespace-nowrap">{label}</td>
                        <td className="py-2.5 text-right text-yellow-400 font-semibold">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-5">
                  <DownloadButton size="md" className="w-full justify-center" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APP SCREENSHOTS SLIDER */}
      <ScreenshotSlider />

      {/* FEATURES */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              The <span className="text-yellow-400">Premium Features</span> at Royal X Casino
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Remember one thing that any online app with low performing features will always be a disaster. So, make sure the app you are going to use has all the premium and top-notch features which will be very helpful in making your gameplay highly perfect. Here we will know what those are features which make Royal X Casino one of the best choices for its users:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.number}
                className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-yellow-400/50 transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black text-sm flex-shrink-0 mt-0.5">
                    {feature.number}
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP GAMES */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              The <span className="text-yellow-400">Top-Rated Games</span> at Royal X Casino
            </h2>
            <Link href="/games" className="hidden sm:flex items-center gap-1 text-yellow-400 hover:text-yellow-300 text-sm font-medium transition-colors">
              View All Games <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-gray-400 mb-8 leading-relaxed max-w-3xl">
            You are going to have the access to the latest casino style and cards category games at Royal X Casino. There are much more in the gallery so let&apos;s know all about them:
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {GAMES.map((game) => (
              <span
                key={game.slug}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-sm text-gray-300 hover:text-yellow-400 hover:border-yellow-400/50 transition-colors"
              >
                {game.emoji} {game.name}
              </span>
            ))}
          </div>
          <div className="text-center">
            <Link href="/games" className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-medium transition-colors">
              Explore All Games in Detail <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* IS IT SAFE */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Is It <span className="text-yellow-400">Safe</span> to Use Royal X Casino?
            </h2>
            <div className="bg-gray-800/50 border border-yellow-400/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300 leading-relaxed">
                  Royal X Casino just like any other gaming apps is also going to be something new for many of you guys. As you must credit your wallet with real cash and then you will be eligible to play all games here. Also, it&apos;s an important thing to know about the gaming apps before you start playing games at these platforms. So, it&apos;s better to learn about the app and start with the low betting games, then move to the high risky levels. Make sure to download the app from any trusted site or use its own official website.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOWNLOAD & INSTALL */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              The <span className="text-yellow-400">Download and Installation</span> of Royal X Casino
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Royal X Casino APK is not at Google Play Store, and you need to get the app from any safe site. But getting the app from its own website will help you to have the genuine APK file and latest version. This means you must allow the unknown sources by navigating to your device security &amp; privacy section. There allowing it will now make your device accept all the files from any other sources.
            </p>
            <p className="text-gray-300 font-medium mb-8">So now we are going to know how to download and install the app:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {DOWNLOAD_STEPS.map((step) => (
                <div key={step.step} className="flex gap-4">
                  <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black text-sm flex-shrink-0 mt-0.5">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <DownloadButton size="lg" />
              <Link href="/how-to/download-install" className="text-yellow-400 hover:text-yellow-300 font-medium text-sm underline">
                Full illustrated download guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SIGN-UP */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              <span className="text-yellow-400">Sign-Up and Log-In</span> at Royal X Casino
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Royal X Casino allows all its users to make an account for free by using their basic information. So here we are going to know how to sign-up at this platform:
            </p>
            <ul className="space-y-3 mb-8">
              {SIGNUP_STEPS.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                  {step}
                </li>
              ))}
            </ul>
            <Link href="/how-to/sign-up" className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-medium text-sm">
              Full sign-up guide → <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* POPULARITY */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Reason Behind <span className="text-yellow-400">Royal X Casino Popularity</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              There are different reasons why within a short period of time Royal X Casino has won millions of hearts and has won the highest casino app title. Here we are going to know the reason behind its quick popularity:
            </p>
            <ul className="space-y-3">
              {POPULARITY_REASONS.map((reason, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <span className="w-6 h-6 bg-yellow-400/10 border border-yellow-400/30 rounded-full text-yellow-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BONUSES */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              What are the <span className="text-yellow-400">Bonuses and Rewards</span> Offered at Royal X Casino?
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              You must know how much bonuses and rewards are offered to its users at Royal X Casino which makes it a highly engaging gaming platform for its users. Here is the full list of those rewards and bonuses:
            </p>
            <div className="space-y-5 mb-8">
              {BONUSES.map((bonus) => (
                <div key={bonus.id} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5 flex items-start gap-4">
                  <span className="text-3xl flex-shrink-0">{bonus.icon}</span>
                  <div>
                    <h3 className="font-bold text-white mb-1">{bonus.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{bonus.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/bonuses" className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 rounded-lg font-semibold hover:bg-yellow-400/20 transition-all">
              View All Bonuses in Detail <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW TO START PLAYING */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
              How to <span className="text-yellow-400">Start Playing</span> at Royal X Casino?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {HOW_TO_PLAY_STEPS.map((item, i) => (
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
        </div>
      </section>

      {/* DEPOSIT & WITHDRAW */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
              How to <span className="text-yellow-400">Deposit and Withdraw</span> at Royal X Casino?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Deposit */}
              <div className="bg-gray-800/50 border border-green-900/40 rounded-xl p-6">
                <h3 className="font-bold text-green-400 text-lg mb-4">Deposit Process</h3>
                <ul className="space-y-3">
                  {[
                    "Launch the Royal X Casino App on your devices and the go to its Wallet section.",
                    "There you will see a dropdown from where you must go with the first one which will be Deposit.",
                    "Then enter the Payment Source which are supported by this app, as here you can use the Easypaisa, JazzCash and local bank accounts.",
                    "Next you must enter the Amount and other details which will be asked here.",
                    "Read all the Terms and Conditions, then hit there on the Pay button to continue.",
                    "This is going to take few minutes and then you can have the credits which you are going to use in your games later.",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Withdraw */}
              <div className="bg-gray-800/50 border border-blue-900/40 rounded-xl p-6">
                <h3 className="font-bold text-blue-400 text-lg mb-4">Withdrawal Process</h3>
                <ul className="space-y-3">
                  {[
                    "Open the Royal X Casino and then you must navigate to its Wallet section.",
                    "Now here choose the Withdrawal and a Payment Method.",
                    "Then Amount along with some account details so be careful while entering that.",
                    "Then read the Guidelines and know the details very well.",
                    "Just go and click on the Pay button so the process will carry on.",
                    "Now few hours it's going to take and then you can get the money from any given source.",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link href="/how-to/deposit" className="inline-flex items-center gap-2 text-sm text-yellow-400 hover:text-yellow-300 font-medium">
                Full deposit guide → <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/how-to/withdraw" className="inline-flex items-center gap-2 text-sm text-yellow-400 hover:text-yellow-300 font-medium">
                Full withdrawal guide → <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WINNING TRICKS */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
              What are the <span className="text-yellow-400">Winning Tricks</span> at Royal X Casino?
            </h2>
            <ul className="space-y-3 mb-8">
              {WINNING_TRICKS.map((trick, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <span className="w-6 h-6 bg-yellow-400 rounded-full text-black text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {trick}
                </li>
              ))}
            </ul>
            <Link href="/winning-tips" className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-medium">
              More Winning Strategies <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PROS & CONS */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Pros & Cons of Royal X Casino" centered />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-800/50 border border-green-900/50 rounded-xl p-6">
              <h3 className="font-bold text-green-400 text-lg mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" /> Pros
              </h3>
              <ul className="space-y-3">
                {PROS.map((pro) => (
                  <li key={pro} className="flex items-start gap-3 text-gray-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-800/50 border border-red-900/50 rounded-xl p-6">
              <h3 className="font-bold text-red-400 text-lg mb-4 flex items-center gap-2">
                <XCircle className="w-5 h-5" /> Cons
              </h3>
              <ul className="space-y-3">
                {CONS.map((con) => (
                  <li key={con} className="flex items-start gap-3 text-gray-300 text-sm">
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <SectionHeading title="FAQs at Royal X Casino" centered />
            <FaqAccordion faqs={HOMEPAGE_FAQS} />
            <div className="text-center mt-6">
              <Link href="/faq" className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-medium">
                View All FAQs <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL NOTE */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Final Note</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                If you think that Royal X Casino is just another common app to have some fun time and leave, then you are wrong. This app is designed in a way that anyone who knows the basic of casino and sports betting then here they can make a good amount of money for themselves in their free time. Safe and secure gameplay environment to play different games, winning unlimited bonuses and then doing the transactions by using the most reliable methods make your gameplay journey very easy.
              </p>
              <p>
                You will see how perfectly this app works and make things easy so that users can never face any kind of hurdles while playing the games from which they can generate a source of passive income for themselves.
              </p>
            </div>
            <div className="mt-8">
              <p className="text-xl font-bold text-yellow-400 mb-6">
                Download Royal X Casino APK file and enjoy the winning streak by becoming one pro player.
              </p>
              <p className="text-lg text-white font-semibold mb-6">Good Luck!</p>
              <DownloadButton size="lg" />
            </div>
          </div>
    </div>
      </section>
    </>
  );
}
