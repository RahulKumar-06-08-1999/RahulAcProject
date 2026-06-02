import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { faqCategories, allFaqs } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { Icon } from "@/components/Icons";
import Link from "next/link";

export const metadata = {
  title: "FAQ | AC Service Questions Answered | Patna AC Repair",
  description:
    "20+ frequently asked questions about AC repair, installation, gas filling, AMC, pricing and emergency service in Patna. Get instant answers.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "FAQ", href: "/faq" },
          ]),
          faqSchema(allFaqs),
        ]}
      />

      <PageHeader
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about AC repair, installation, gas filling, AMC and pricing in Patna."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />

      <section className="section bg-white">
        <div className="container-narrow max-w-4xl">
          {faqCategories.map((cat) => (
            <div key={cat.category} className="mb-10">
              <h2 className="heading-3 mb-4 flex items-center gap-2">
                <Icon name="snowflake" className="w-6 h-6 text-primary-500" strokeWidth={2} />
                {cat.category}
              </h2>
              <div className="space-y-3">
                {cat.items.map((it, i) => (
                  <details
                    key={i}
                    className="group rounded-xl border border-gray-200 bg-white open:border-primary-200 open:bg-primary-50/40 transition"
                  >
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 font-semibold text-gray-900">
                      <span>{it.q}</span>
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center group-open:rotate-180 transition-transform">
                        <Icon name="chevronDown" className="w-4 h-4" strokeWidth={2.5} />
                      </span>
                    </summary>
                    <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
                      {it.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Still Have Questions?"
        subtitle="Call us anytime — we're happy to help."
      />
    </>
  );
}
