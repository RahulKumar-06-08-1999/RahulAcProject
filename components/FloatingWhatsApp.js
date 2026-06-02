"use client";

import { useState, useEffect } from "react";
import { whatsappLink } from "@/lib/siteConfig";
import { Icon } from "./Icons";

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`hidden md:flex fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-[#25D366] text-white items-center justify-center shadow-hover hover:scale-110 transition-all duration-300 ${
        show ? "opacity-100 scale-100" : "opacity-0 scale-50"
      }`}
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping"></span>
      <span className="relative">
        <Icon name="whatsapp" className="w-7 h-7" strokeWidth={2} />
      </span>
    </a>
  );
}
