"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { APP_INFO } from "@/data/app";

interface DownloadButtonProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

export default function DownloadButton({
  size = "md",
  className = "",
  label,
}: DownloadButtonProps) {
  const [sliding, setSliding] = useState(false);

  const iconSize = size === "lg" ? "w-6 h-6" : size === "sm" ? "w-4 h-4" : "w-5 h-5";

  const circleSize = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  }[size];

  const textSize = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  }[size];

  const padding = {
    sm: "pl-1 pr-4 py-1",
    md: "pl-1 pr-5 py-1",
    lg: "pl-1 pr-6 py-1",
  }[size];

  const handleClick = () => {
    if (sliding) return;
    setSliding(true);
    setTimeout(() => setSliding(false), 700);

    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "apk_download_click", {
        event_category: "engagement",
        event_label: "download_button",
      });
    }
    setTimeout(() => {
      window.open(APP_INFO.downloadUrl, "_blank", "noopener,noreferrer");
    }, 350);
  };

  return (
    <button
      onClick={handleClick}
      className={`group inline-flex items-center gap-3 bg-transparent border-2 border-yellow-400 rounded-full cursor-pointer select-none transition-all duration-200 hover:border-yellow-300 hover:shadow-[0_0_20px_rgba(250,204,21,0.35)] active:scale-95 overflow-hidden ${padding} ${className}`}
    >
      {/* Circular icon container */}
      <span
        className={`${circleSize} rounded-full bg-yellow-400 group-hover:bg-yellow-300 flex items-center justify-center flex-shrink-0 transition-colors duration-200 overflow-hidden relative`}
      >
        {/* Sliding icon wrapper */}
        <span
          className={`flex items-center justify-center transition-transform duration-[550ms] ease-in-out ${
            sliding ? "translate-x-[200%]" : "translate-x-0"
          }`}
        >
          <Download className={`${iconSize} text-black`} strokeWidth={2.5} />
        </span>

        {/* Ghost icon entering from left */}
        <span
          className={`absolute flex items-center justify-center transition-transform duration-[550ms] ease-in-out ${
            sliding ? "translate-x-0" : "-translate-x-[200%]"
          }`}
        >
          <Download className={`${iconSize} text-black`} strokeWidth={2.5} />
        </span>
      </span>

      {/* Label */}
      <span className={`${textSize} font-bold text-yellow-400 group-hover:text-yellow-300 transition-colors duration-200 whitespace-nowrap`}>
        {label ?? `Download APK ${APP_INFO.version}`}
      </span>
    </button>
  );
}
