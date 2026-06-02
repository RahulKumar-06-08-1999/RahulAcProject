import { phoneLink, whatsappLink } from "@/lib/siteConfig";
import { Icon } from "./Icons";

export default function FinalCTA() {
  return (
    <section className="section bg-blue-gradient text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-10 bg-grid"></div>
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>

      <div className="container-narrow relative text-center max-w-3xl mx-auto">
        <Icon name="snowflake" className="w-12 h-12 mx-auto mb-4 animate-float" strokeWidth={1.5} />
        <h2 className="heading-2 text-white">Need AC Repair in Patna?</h2>
        <p className="text-blue-100 text-lg mt-4 max-w-2xl mx-auto">
          Don't sweat it. Call us now for fast, professional AC service — same-day visits available across Patna and nearby areas.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <a
            href={phoneLink()}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-lg shadow-hover hover:scale-105 transition-transform text-base"
          >
            <Icon name="phone" className="w-5 h-5" /> Call Now
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] text-white font-bold rounded-lg shadow-hover hover:scale-105 transition-transform text-base"
          >
            <Icon name="whatsapp" className="w-5 h-5" /> WhatsApp Now
          </a>
        </div>
      </div>
    </section>
  );
}
