// Reusable service detail template.
// Used by every /services/[slug] page.

import PageHeader from "@/components/PageHeader";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icons";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import { services } from "@/lib/services";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: `${service.name} Patna | Expert ${service.name} Service in Patna`,
    description: `${service.name} in Patna. ${service.description.slice(0, 140)} Same-day service, expert technicians, transparent pricing.`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default function ServicePage({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: service.name, href: `/services/${service.slug}` },
          ]),
          serviceSchema(service),
          faqSchema(service.faqs),
        ]}
      />

      <PageHeader
        eyebrow={service.name}
        title={`${service.name} in Patna`}
        subtitle={service.short}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />

      {/* Description */}
      <section className="section bg-white">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <span className="eyebrow">Overview</span>
              <h2 className="heading-2 mt-3">About Our {service.name} Service</h2>
              <p className="text-gray-600 mt-4 leading-relaxed text-lg">{service.description}</p>
            </div>
            <div className="bg-primary-50 rounded-2xl p-6 h-fit">
              <h3 className="font-bold text-gray-900 text-lg">Quick Book</h3>
              <p className="text-sm text-gray-600 mt-2">Same-day service available across Patna.</p>
              <Link href="/contact" className="btn-primary w-full mt-4 !py-2.5 text-sm">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-gray-50">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="heading-2 mt-3">Benefits of Our {service.name}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {service.benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-soft">
                <div className="w-8 h-8 flex-shrink-0 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                  <Icon name="check" className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <span className="text-gray-700 text-sm">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-white">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Our Process</span>
            <h2 className="heading-2 mt-3">How We Do It</h2>
          </div>
          <ol className="space-y-4 max-w-3xl mx-auto">
            {service.process.map((step, i) => (
              <li key={i} className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5 shadow-soft">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold">
                  {i + 1}
                </div>
                <p className="text-gray-700">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={service.faqs}
        title={`${service.name} FAQs`}
        subtitle="Common questions about our service."
      />

      <CTASection
        title={`Book ${service.name} in Patna`}
        subtitle="Same-day service. Call now or message on WhatsApp."
      />
    </>
  );
}
