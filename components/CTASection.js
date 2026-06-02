import { phoneLink, whatsappLink } from "@/lib/siteConfig";
import { Icon } from "./Icons";

export default function CTASection({
  title = "Need AC Repair in Patna?",
  subtitle = "Same-day service available. Call us or message on WhatsApp now.",
  variant = "gradient",
}) {
  const bg = variant === "gradient" ? "bg-blue-gradient text-white" : "bg-primary-600 text-white";
  return (
    <section className={`${bg} relative overflow-hidden`}>
      <div className="container-narrow py-12 md:py-16 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
            <p className="opacity-90 mt-2 max-w-2xl">{subtitle}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href={phoneLink()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary-700 font-bold rounded-lg shadow-card hover:scale-105 transition-transform"
            >
              <Icon name="phone" className="w-5 h-5" /> Call Now
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold rounded-lg shadow-card hover:scale-105 transition-transform"
            >
              <Icon name="whatsapp" className="w-5 h-5" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
