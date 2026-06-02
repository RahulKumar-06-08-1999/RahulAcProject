import { Icon } from "./Icons";

const items = [
  { icon: "users",   title: "Experienced Technicians", desc: "20+ years average experience. Trained on all major AC brands." },
  { icon: "shield",  title: "Genuine Spare Parts",    desc: "We use only OEM parts with manufacturer warranty." },
  { icon: "rupee",   title: "Transparent Pricing",     desc: "Estimate before any work begins. No hidden charges, no surprises." },
  { icon: "zap",     title: "Quick Response",          desc: "Same-day service across Patna. Emergency visits usually within 1–3 hours." },
  { icon: "clock",   title: "Emergency Service",       desc: "Available 7 days a week, including weekends and most holidays." },
  { icon: "heart",   title: "Customer Satisfaction",   desc: "10,000+ happy customers. We don't rest until you're 100% satisfied." },
];

export default function WhyChooseUs() {
  return (
    <section className="section bg-gray-50">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">Why Choose Us</span>
          <h2 className="heading-2 mt-3">Patna's Most Trusted AC Service Team</h2>
          <p className="text-gray-600 mt-4 text-lg">
            Six reasons homeowners and businesses across Patna choose us year after year.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <div key={i} className="card card-hover flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-primary-600 text-white flex items-center justify-center">
                <Icon name={it.icon} className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{it.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
