import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { areas } from "@/lib/areas";
import { breadcrumbSchema } from "@/lib/schema";
import { Icon } from "@/components/Icons";
import Link from "next/link";

export const metadata = {
  title: "Areas We Serve in Patna | AC Service Across All Patna Localities",
  description:
    "We provide AC repair, installation and service across all major localities in Patna — Kankarbagh, Boring Road, Rajendra Nagar, Bailey Road, Danapur, Phulwari Sharif, Patliputra, Ashiana Nagar and more.",
  alternates: { canonical: "/areas-we-serve" },
};

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Areas We Serve", href: "/areas-we-serve" },
        ])}
      />

      <PageHeader
        eyebrow="Service Areas"
        title="Areas We Serve in Patna"
        subtitle="Same-day AC service across all major localities in Patna and surrounding areas."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Areas We Serve" },
        ]}
      />

      <section className="section bg-white">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="heading-2">Fast AC Service Across Patna</h2>
            <p className="text-gray-600 mt-4 text-lg">
              We cover all major residential and commercial areas of Patna. Our technicians usually reach within
              30–90 minutes of your call.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((a) => (
              <article key={a.slug} className="card card-hover">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                    <Icon name="mapPin" className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{a.name}</h3>
                </div>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">{a.description}</p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-xs text-gray-500 font-semibold mb-1">Key Landmarks:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {a.landmarks.map((l) => (
                      <span key={l} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">{l}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight bg-gray-50">
        <div className="container-narrow text-center">
          <h2 className="heading-3">Don't See Your Area?</h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            We probably still cover it! Patna and surrounding areas within 30 km — just give us a call to confirm.
          </p>
        </div>
      </section>

      <CTASection
        title="Book AC Service in Your Area"
        subtitle="Call now and our technician will reach you the same day."
      />
    </>
  );
}
