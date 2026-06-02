"use client";

import { useState, useEffect } from "react";
import { siteConfig, phoneLink, whatsappLink } from "@/lib/siteConfig";
import { Icon } from "./Icons";

export default function StickyMobileButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`lg:hidden fixed bottom-0 left-0 right-0 z-30 transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="grid grid-cols-2 gap-1 p-2 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <a
          href={phoneLink()}
          className="flex items-center justify-center gap-2 py-3 bg-primary-600 text-white font-bold rounded-lg shadow-card active:scale-95 transition-transform"
        >
          <Icon name="phone" className="w-5 h-5" />
          Call Now
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white font-bold rounded-lg shadow-card active:scale-95 transition-transform"
        >
          <Icon name="whatsapp" className="w-5 h-5" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
