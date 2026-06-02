import Link from "next/link";
import { services } from "@/lib/services";
import { Icon } from "./Icons";

export default function ServicesOverview() {
  return (
    <section className="section bg-white">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">Our Services</span>
          <h2 className="heading-2 mt-3">Complete AC Services in Patna</h2>
          <p className="text-gray-600 mt-4 text-lg">
            From repair and installation to annual maintenance contracts — we cover every AC service you need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="card card-hover group flex flex-col"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <Icon name={s.icon} className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mt-4 group-hover:text-primary-700 transition">
                {s.name}
              </h3>
              <p className="text-sm text-gray-600 mt-2 flex-1">{s.short}</p>
              <span className="inline-flex items-center gap-1 text-primary-600 font-semibold text-sm mt-4 group-hover:gap-2 transition-all">
                Learn more <Icon name="arrow" className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/services" className="btn-secondary">
            View All Services <Icon name="arrow" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
