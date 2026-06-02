import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/services";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { Icon } from "@/components/Icons";
import Link from "next/link";

export const metadata = {
  title: "AC Services in Patna | Repair, Installation, Gas Filling & AMC",
  description:
    "Complete AC services in Patna — repair, installation, gas refilling, maintenance, AMC plans and more. All brands serviced. Same-day visits available.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="Our Services"
        title="Complete AC Services in Patna"
        subtitle="From quick repairs to full installations and AMC plans — we cover every AC need under one roof."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <section className="section bg-white">
        <div className="container-narrow">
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
                  View details <Icon name="arrow" className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="section-tight bg-gray-50">
        <div className="container-narrow text-center">
          <span className="eyebrow">Brands We Service</span>
          <h2 className="heading-3 mt-3">All Major AC Brands</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Our technicians are trained on every major AC brand sold in India.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              "Daikin", "Voltas", "LG", "Samsung", "Blue Star", "Hitachi",
              "Carrier", "Whirlpool", "Lloyd", "Panasonic", "O General",
              "Mitsubishi", "Toshiba", "Haier", "Godrej", "IFB",
            ].map((b) => (
              <span
                key={b}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-semibold text-gray-700 shadow-soft"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not Sure What You Need?"
        subtitle="Call us — our team will help you identify the issue and book the right service."
      />
    </>
  );
}
