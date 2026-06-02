import { Icon } from "./Icons";

const items = [
  { icon: "award",   label: "20+ Years",         sub: "Experience" },
  { icon: "clock",   label: "Same Day",          sub: "Service" },
  { icon: "users",   label: "Expert",            sub: "Technicians" },
  { icon: "rupee",   label: "Affordable",        sub: "Pricing" },
];

export default function TrustIndicators() {
  return (
    <section className="bg-white border-y border-gray-100">
      <div className="container-narrow py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {items.map((it, i) => (
            <div key={i} className="flex items-center justify-center gap-3 text-center md:text-left group">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <Icon name={it.icon} className="w-6 h-6 md:w-7 md:h-7" />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-base md:text-lg leading-tight">{it.label}</div>
                <div className="text-xs md:text-sm text-gray-500">{it.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
