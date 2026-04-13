import Link from "next/link";
import { Gamepad2, Shield, AlertTriangle } from "lucide-react";
import { APP_INFO } from "@/data/app";

const footerLinks = {
  "Quick Links": [
    { href: "/download", label: "Download APK" },
    { href: "/games", label: "Games" },
    { href: "/bonuses", label: "Bonuses" },
    { href: "/royal-x-casino-for-pc", label: "For PC" },
    { href: "/royal-x-casino-for-ios", label: "For iOS" },
    { href: "/old-versions", label: "Old Versions" },
    { href: "/winning-tips", label: "Winning Tips" },
    { href: "/faq", label: "FAQ" },
  ],
  "How-To Guides": [
    { href: "/how-to/download-install", label: "Download & Install" },
    { href: "/how-to/sign-up", label: "Sign Up" },
    { href: "/how-to/deposit", label: "Deposit" },
    { href: "/how-to/withdraw", label: "Withdraw" },
    { href: "/how-to/redeem-code", label: "Redeem Code" },
    { href: "/how-to/recover-password", label: "Recover Password" },
  ],
  Legal: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-of-service", label: "Terms of Service" },
    { href: "/responsible-gambling", label: "Responsible Gambling" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800 mt-16">
      {/* Responsible Gambling Banner */}
      <div className="bg-red-950/50 border-b border-red-900/50 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-3 text-center text-sm">
          <div className="flex items-center gap-2 text-red-400">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span className="font-semibold">18+ Only</span>
          </div>
          <span className="text-gray-400">
            Gambling involves risk. Play responsibly.{" "}
            <Link href="/responsible-gambling" className="text-red-400 hover:text-red-300 underline">
              Get Help
            </Link>
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-black" />
              </div>
              <span className="text-white font-bold text-lg">
                Royal<span className="text-yellow-400">X</span> Casino
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              The most complete guide for Royal X Casino APK. Download the latest version, learn how to play, and win real cash in Pakistan.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Safe & Secure Information</span>
            </div>
            {/* Payment badges */}
            <div className="flex flex-wrap gap-2 mt-4">
              {APP_INFO.paymentMethods.map((method) => (
                <span
                  key={method}
                  className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-400 border border-gray-700"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Footer links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-yellow-400 text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>
            © {currentYear} RoyalX Casino Guide. For informational purposes only.
          </p>
          <p className="flex items-center gap-1">
            <span>Version</span>
            <span className="text-yellow-400 font-medium">{APP_INFO.version}</span>
            <span>· Android {APP_INFO.requirements}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
