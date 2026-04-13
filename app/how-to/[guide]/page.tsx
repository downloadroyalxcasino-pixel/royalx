import { notFound } from "next/navigation";
import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { CheckCircle, ArrowRight, ChevronRight, BookOpen } from "lucide-react";
import DownloadButton from "@/components/ui/DownloadButton";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SchemaScript from "@/components/seo/SchemaScript";
import { howToSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_INFO } from "@/data/app";
import { GUIDES } from "@/data/guides";

interface Props {
  params: Promise<{ guide: string }>;
}

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { guide: guideSlug } = await params;
  const guide = GUIDES.find((g) => g.slug === guideSlug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.metaDescription,
    alternates: { canonical: `${SITE_INFO.url}/how-to/${guideSlug}` },
  };
}

const ALL_GUIDES_NAV = [
  { slug: "download-install", label: "Download & Install", emoji: "📥" },
  { slug: "sign-up", label: "Sign Up & Log In", emoji: "👤" },
  { slug: "deposit", label: "Deposit Money", emoji: "💳" },
  { slug: "withdraw", label: "Withdraw Winnings", emoji: "💸" },
  { slug: "recover-password", label: "Recover Password", emoji: "🔑" },
  { slug: "bind-email", label: "Bind Email", emoji: "📧" },
  { slug: "redeem-code", label: "Redeem Code", emoji: "🎁" },
];

/**
 * Converts a prose string with __anchor text__ markers and their href map
 * into a React JSX-compatible array of strings and Link components.
 *
 * e.g. "Read our __sign-up guide__ for details"
 *   → ["Read our ", <Link href="/how-to/sign-up">sign-up guide</Link>, " for details"]
 */
function renderProseWithLinks(
  prose: string,
  links: { anchor: string; href: string }[]
): (string | React.ReactElement)[] {
  const linkMap = new Map(links.map((l) => [l.anchor, l.href]));
  const parts: (string | React.ReactElement)[] = [];
  let remaining = prose;

  while (remaining.length > 0) {
    const match = remaining.match(/__(.+?)__/);
    if (!match || match.index === undefined) {
      parts.push(remaining);
      break;
    }
    if (match.index > 0) {
      parts.push(remaining.slice(0, match.index));
    }
    const anchor = match[1];
    const href = linkMap.get(anchor) ?? "#";
    parts.push(
      <Link
        key={anchor}
        href={href}
        className="text-yellow-400 hover:text-yellow-300 underline underline-offset-2 font-medium transition-colors"
      >
        {anchor}
      </Link>
    );
    remaining = remaining.slice(match.index + match[0].length);
  }
  return parts;
}

export default async function GuidePage({ params }: Props) {
  const { guide: guideSlug } = await params;
  const guide = GUIDES.find((g) => g.slug === guideSlug);
  if (!guide) notFound();

  const currentIndex = ALL_GUIDES_NAV.findIndex((g) => g.slug === guideSlug);
  const prevGuide = ALL_GUIDES_NAV[currentIndex - 1];
  const nextGuide = ALL_GUIDES_NAV[currentIndex + 1];

  const breadcrumbItems = [
    { name: "Home", url: SITE_INFO.url },
    { name: "How-To Guides", url: `${SITE_INFO.url}/how-to/download-install` },
    { name: guide.title, url: `${SITE_INFO.url}/how-to/${guideSlug}` },
  ];

  return (
    <>
      <SchemaScript
        schema={howToSchema({
          title: guide.title,
          description: guide.intro,
          steps: guide.steps,
          tools: guide.tools,
          supply: guide.supply,
        })}
      />
      <SchemaScript schema={breadcrumbSchema(breadcrumbItems)} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[
            {
              name: "How-To Guides",
              // Use a sibling guide as the parent link so the parent href never
              // matches the current page href (avoids duplicate-key React error)
              href: guideSlug === "download-install"
                ? "/how-to/sign-up"
                : "/how-to/download-install",
            },
            { name: guide.title, href: `/how-to/${guideSlug}` },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* ── Sidebar ── */}
          <aside className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 sticky top-24">
              <h3 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-yellow-400" />
                All How-To Guides
              </h3>
              <nav className="space-y-1">
                {ALL_GUIDES_NAV.map((nav) => (
                  <Link
                    key={nav.slug}
                    href={`/how-to/${nav.slug}`}
                    className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg transition-all ${
                      nav.slug === guideSlug
                        ? "bg-yellow-400/10 text-yellow-400 border border-yellow-400/30 font-semibold"
                        : "text-gray-400 hover:text-yellow-400 hover:bg-gray-800"
                    }`}
                  >
                    <span>{nav.emoji}</span>
                    <span>{nav.label}</span>
                    {nav.slug === guideSlug && (
                      <ChevronRight className="w-3 h-3 ml-auto" />
                    )}
                  </Link>
                ))}
              </nav>

              {/* Tools / Supply */}
              {guide.tools && guide.tools.length > 0 && (
                <div className="mt-5 border-t border-gray-700 pt-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    What you need
                  </p>
                  <ul className="space-y-1.5">
                    {guide.tools.map((tool) => (
                      <li key={tool} className="flex items-start gap-2 text-xs text-gray-400">
                        <CheckCircle className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>

          {/* ── Main content ── */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <h1 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
              {guide.title}
            </h1>
            <p className="text-gray-400 leading-relaxed mb-6 text-base border-l-4 border-yellow-400 pl-4">
              {guide.intro}
            </p>

            {/* ── Before-start contextual links ── */}
            {guide.beforeStart && guide.beforeStart.length > 0 && (
              <div className="bg-gray-800/50 border border-yellow-400/20 rounded-xl p-5 mb-8 space-y-3">
                <p className="text-xs font-semibold text-yellow-400 uppercase tracking-wide mb-1">
                  Before you start
                </p>
                {guide.beforeStart.map((block, i) => (
                  <p key={i} className="text-gray-300 text-sm leading-relaxed">
                    {renderProseWithLinks(block.prose, block.links)}
                  </p>
                ))}
              </div>
            )}

            {/* ── Steps ── */}
            <ol className="space-y-5 mb-10">
              {guide.steps.map((step, i) => (
                <li
                  key={i}
                  id={`step-${i + 1}`}
                  className="flex gap-4 scroll-mt-24"
                >
                  <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black text-sm flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex-1">
                    <h2 className="font-bold text-white mb-1.5">
                      Step {i + 1}: {step.title}
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* ── Tips ── */}
            {guide.tips && guide.tips.length > 0 && (
              <div className="bg-gray-800/50 border border-green-900/30 rounded-xl p-5 mb-8">
                <h2 className="font-bold text-green-400 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" /> Making Your Password Secure at Royal X Casino
                </h2>
                <p className="text-gray-400 text-sm mb-3 leading-relaxed">
                  There are few steps using them you can make your password safe and secure from any kind of hacking issues:
                </p>
                <ul className="space-y-2">
                  {guide.tips.map((tip, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-gray-300 text-sm"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ── After-complete contextual internal links ── */}
            {guide.afterComplete && guide.afterComplete.length > 0 && (
              <div className="bg-gray-900 border border-gray-700 rounded-xl p-5 mb-8 space-y-3">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                  What to do next
                </p>
                {guide.afterComplete.map((block, i) => (
                  <p key={i} className="text-gray-300 text-sm leading-relaxed">
                    {renderProseWithLinks(block.prose, block.links)}
                  </p>
                ))}
              </div>
            )}

            {/* ── Prev / Next navigation ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {prevGuide && (
                <Link
                  href={`/how-to/${prevGuide.slug}`}
                  className="flex items-center gap-3 bg-gray-800/50 border border-gray-700 rounded-xl p-4 hover:border-yellow-400/50 transition-all group"
                >
                  <ArrowRight className="w-5 h-5 text-gray-500 rotate-180 flex-shrink-0 group-hover:text-yellow-400" />
                  <div>
                    <p className="text-xs text-gray-500">Previous</p>
                    <p className="text-sm font-semibold text-white group-hover:text-yellow-400 transition-colors">
                      {prevGuide.emoji} {prevGuide.label}
                    </p>
                  </div>
                </Link>
              )}
              {nextGuide && (
                <Link
                  href={`/how-to/${nextGuide.slug}`}
                  className={`flex items-center justify-between bg-gray-800/50 border border-gray-700 rounded-xl p-4 hover:border-yellow-400/50 transition-all group ${!prevGuide ? "sm:col-start-2" : ""}`}
                >
                  <div>
                    <p className="text-xs text-gray-500">Next Step</p>
                    <p className="text-sm font-semibold text-white group-hover:text-yellow-400 transition-colors">
                      {nextGuide.emoji} {nextGuide.label}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 flex-shrink-0 group-hover:text-yellow-400" />
                </Link>
              )}
            </div>

            {/* ── All guides link grid ── */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-5 mb-8">
              <h2 className="font-semibold text-white mb-4 text-sm">
                Explore All How-To Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ALL_GUIDES_NAV.filter((g) => g.slug !== guideSlug).map((nav) => (
                  <Link
                    key={nav.slug}
                    href={`/how-to/${nav.slug}`}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-yellow-400 px-3 py-2 rounded-lg hover:bg-gray-800 transition-all group"
                  >
                    <span>{nav.emoji}</span>
                    <span>{nav.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-auto text-gray-600 group-hover:text-yellow-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* ── CTA ── */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 rounded-xl p-6 text-center">
              <h2 className="text-xl font-bold text-white mb-2">
                {guideSlug === "download-install"
                  ? "Download Royal X Casino APK Now"
                  : "Need the App First?"}
              </h2>
              <p className="text-gray-400 text-sm mb-5">
                {guideSlug === "download-install"
                  ? "Get the latest version V2.54.1 directly from the official source."
                  : "Download Royal X Casino APK to follow the steps in this guide."}
              </p>
              <DownloadButton size="md" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
