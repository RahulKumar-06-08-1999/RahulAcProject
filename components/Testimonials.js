import { testimonials } from "@/lib/testimonials";
import { Icon } from "./Icons";

export default function Testimonials({ limit = 6, heading = true }) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;
  return (
    <section className="section bg-gray-50">
      <div className="container-narrow">
        {heading && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Testimonials</span>
            <h2 className="heading-2 mt-3">What Patna Customers Say</h2>
            <p className="text-gray-600 mt-4 text-lg">
              Real feedback from real customers across Patna.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div key={i} className="card card-hover flex flex-col">
              <div className="flex items-center gap-1 text-accent">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Icon key={k} name="star" className="w-4 h-4" fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 mt-4 flex-1 italic">"{t.text}"</p>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="font-bold text-gray-900">{t.name}</div>
                <div className="text-xs text-gray-500">{t.location}</div>
                <div className="text-xs text-primary-600 font-semibold mt-1">{t.service}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
