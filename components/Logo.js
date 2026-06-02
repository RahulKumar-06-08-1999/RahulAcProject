"use client";

import { siteConfig } from "@/lib/siteConfig";

export default function Logo({ className = "w-10 h-10", showText = true }) {
  return (
    <div className={`flex items-center gap-2 group cursor-pointer`}>
      {/* Custom Icon Box */}
      <div className={`${className} rounded-xl bg-gradient-to-br from-blue-600 to-primary-700 flex items-center justify-center text-white shadow-card group-hover:shadow-hover transition-all duration-300 relative overflow-hidden`}>
        {/* Abstract "R" and Cooling Wave */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 relative z-10"
        >
          <path
            d="M7 17V7H11.5C13.433 7 15 8.567 15 10.5C15 12.433 13.433 14 11.5 14H7L15 17"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 14C18.5 14 20 12 20 12C20 12 18.5 10 17 10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-pulse"
          />
        </svg>
        
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="leading-tight">
          <div className="font-bold text-gray-900 text-sm md:text-base tracking-tight">
            {siteConfig.shortName.split(" ").map((word, i) => (
              <span key={i} className={i === 0 ? "text-primary-700" : ""}>{word} </span>
            ))}
          </div>
          <div className="text-[10px] md:text-xs text-gray-500 font-medium">
            Patna's Trusted AC Experts
          </div>
        </div>
      )}
    </div>
  );
}
