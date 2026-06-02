"use client";

import { siteConfig, phoneLink, whatsappLink } from "@/lib/siteConfig";
import { Icon } from "./Icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient bg-grid">
      <div className="container-narrow relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
          {/* Left: text */}
          <div className="animate-fade-up">
            <span className="badge mb-4">
              <Icon name="shield" className="w-3 h-3 mr-1" strokeWidth={2.5} />
              Trusted by 10,000+ Patna Homes & Businesses
            </span>
            <h1 className="heading-1 text-balance mt-4">
              Trusted <span className="text-primary-600">AC Repair</span> & Service Experts in Patna
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mt-6 max-w-xl text-balance">
              20+ Years of Experience in AC Installation, Repair, Gas Filling & Maintenance.
              Same-day service across Patna and nearby areas.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a href={phoneLink()} className="btn-primary text-base">
                <Icon name="phone" className="w-5 h-5" /> Call Now
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-base"
              >
                <Icon name="whatsapp" className="w-5 h-5" /> WhatsApp Now
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 text-sm text-gray-600">
              <div className="flex items-center gap-1.5">
                <Icon name="check" className="w-4 h-4 text-green-600" strokeWidth={2.5} />
                No Fix No Charge
              </div>
              <div className="flex items-center gap-1.5">
                <Icon name="check" className="w-4 h-4 text-green-600" strokeWidth={2.5} />
                Same-day Service
              </div>
              <div className="flex items-center gap-1.5">
                <Icon name="check" className="w-4 h-4 text-green-600" strokeWidth={2.5} />
                Genuine Parts
              </div>
            </div>
          </div>

          {/* Right: hero illustration */}
          <div className="relative animate-fade-in">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroIllustration() {
  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      {/* Glow */}
      <div className="absolute inset-0 bg-primary-200/40 rounded-full blur-3xl"></div>

      {/* Card */}
      <div className="relative w-full h-full">
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full drop-shadow-2xl"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* AC unit (indoor) */}
          <rect x="60" y="100" width="280" height="80" rx="8" fill="#ffffff" stroke="#2563eb" strokeWidth="3" />
          <rect x="70" y="115" width="260" height="50" rx="4" fill="#dbeafe" />
          <line x1="100" y1="140" x2="300" y2="140" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="320" cy="120" r="4" fill="#2563eb" />

          {/* Display */}
          <rect x="76" y="108" width="40" height="14" rx="2" fill="#1e3a8a" />
          <text x="96" y="118" fontSize="9" fill="#93c5fd" textAnchor="middle" fontFamily="monospace">22°C</text>

          {/* Cool air waves */}
          <path d="M 100 200 Q 110 215 100 230 Q 90 245 100 260" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.6" />
          <path d="M 150 200 Q 160 215 150 230 Q 140 245 150 260" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.6" />
          <path d="M 200 200 Q 210 215 200 230 Q 190 245 200 260" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.6" />
          <path d="M 250 200 Q 260 215 250 230 Q 240 245 250 260" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.6" />
          <path d="M 300 200 Q 310 215 300 230 Q 290 245 300 260" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.6" />

          {/* Outdoor unit */}
          <rect x="220" y="270" width="130" height="90" rx="6" fill="#ffffff" stroke="#2563eb" strokeWidth="3" />
          <circle cx="285" cy="315" r="25" fill="none" stroke="#2563eb" strokeWidth="2" />
          <circle cx="285" cy="315" r="15" fill="#dbeafe" />
          <g transform="rotate(0 285 315)">
            <path d="M 285 300 L 290 315 L 285 330 L 280 315 Z" fill="#2563eb" />
            <path d="M 270 315 L 285 320 L 300 315 L 285 310 Z" fill="#2563eb" />
            <path d="M 285 300 L 285 330" stroke="#ffffff" strokeWidth="1" />
          </g>

          {/* Snowflake decoration */}
          <g transform="translate(80, 80)" opacity="0.85">
            <circle r="22" fill="#dbeafe" />
            <g stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round">
              <line x1="0" y1="-12" x2="0" y2="12" />
              <line x1="-10" y1="-6" x2="10" y2="6" />
              <line x1="-10" y1="6" x2="10" y2="-6" />
              <path d="M 0 -12 L -3 -8 M 0 -12 L 3 -8" fill="none" />
              <path d="M 0 12 L -3 8 M 0 12 L 3 8" fill="none" />
            </g>
          </g>

          {/* Sparkle */}
          <g transform="translate(330, 90)">
            <path d="M 0 -10 L 2 -2 L 10 0 L 2 2 L 0 10 L -2 2 L -10 0 L -2 -2 Z" fill="#f59e0b" />
          </g>
          <g transform="translate(50, 280)">
            <path d="M 0 -6 L 1.5 -1.5 L 6 0 L 1.5 1.5 L 0 6 L -1.5 1.5 L -6 0 L -1.5 -1.5 Z" fill="#f59e0b" />
          </g>
        </svg>
      </div>
    </div>
  );
}
