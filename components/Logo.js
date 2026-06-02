"use client";

import { siteConfig } from "@/lib/siteConfig";

export default function Logo({ className = "w-12 h-12", showText = true }) {
  return (
    <div className={`flex items-center gap-2 group cursor-pointer`}>
      {/* Custom Designed RS Logo */}
      <div className={`${className} rounded-xl bg-gradient-to-br from-[#0061ff] to-[#60efff] flex items-center justify-center text-white shadow-lg group-hover:shadow-blue-500/20 transition-all duration-300 relative overflow-hidden ring-2 ring-white/20`}>
        {/* Clean, clearly separated "RS" monogram */}
        <span className="relative z-10 font-extrabold tracking-tight text-white select-none leading-none text-lg md:text-xl">
          RS
        </span>

        {/* Subtle Shine Effect */}
        <div className="absolute -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-40 group-hover:animate-shine" />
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
