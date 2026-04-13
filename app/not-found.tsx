import Link from "next/link";
import { Home, Download, Gamepad2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-extrabold text-yellow-400 mb-4">404</div>
        <h1 className="text-2xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          The page you are looking for does not exist. It may have moved or been removed.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-300 transition-all"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            href="/download"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-800 border border-gray-700 text-gray-300 font-medium rounded-lg hover:border-yellow-400/50 transition-all"
          >
            <Download className="w-4 h-4" />
            Download APK
          </Link>
          <Link
            href="/games"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-800 border border-gray-700 text-gray-300 font-medium rounded-lg hover:border-yellow-400/50 transition-all"
          >
            <Gamepad2 className="w-4 h-4" />
            Browse Games
          </Link>
        </div>
      </div>
    </div>
  );
}
