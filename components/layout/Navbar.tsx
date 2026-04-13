"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Download, Gamepad2 } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";

const navLinks = [
  { href: "/games", label: "Games" },
  { href: "/bonuses", label: "Bonuses" },
  { href: "/how-to/download-install", label: "How-To" },
  { href: "/winning-tips", label: "Winning Tips" },
  { href: "/old-versions", label: "Old Versions" },
  { href: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-black" />
            </div>
            <span className="text-white font-bold text-lg leading-tight">
              Royal<span className="text-yellow-400">X</span> Casino
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-yellow-400 text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <DownloadButton size="sm" label="Download APK" />
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-400 hover:text-white p-1"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-300 hover:text-yellow-400 py-2 font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <DownloadButton size="sm" label="Download APK" className="w-full justify-center" />
          </div>
        </div>
      )}
    </header>
  );
}
