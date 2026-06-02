import PageHeader from "@/components/PageHeader";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { testimonials } from "@/lib/testimonials";
import { breadcrumbSchema } from "@/lib/schema";
import { Icon } from "@/components/Icons";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Customer Testimonials | AC Service Reviews from Patna",
  description:
    "Read what our customers across Patna say about our AC repair, installation, gas filling and maintenance services. 4.9★ average rating from 1200+ reviews.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  // Aggregate review schema
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.businessName,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "1200",
      bestRating: "5",
      worstRating: "1",
    },
    review: testimonials.map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.name },
      reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: "5" },
      reviewBody: t.text,
      itemReviewed: { "@type": "Service", name: t.service },
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Testimonials", href: "/testimonials" },
          ]),
          reviewSchema,
        ]}
      />

      <PageHeader
        eyebrow="Testimonials"
        title="What Patna Customers Say About Us"
        subtitle="Real reviews from real customers across Patna. Rated 4.9★ by 1200+ verified customers."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Testimonials" },
        ]}
      />

      {/* Stats */}
      <section className="section-tight bg-white border-b border-gray-100">
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: "4.9★",   l: "Average Rating" },
              { n: "1,200+", l: "Verified Reviews" },
              { n: "98%",    l: "Would Recommend" },
              { n: "85%",    l: "Repeat Customers" },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-bold text-primary-600">{s.n}</div>
                <div className="text-sm text-gray-600 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials heading={false} />

      <section className="section bg-white">
        <div className="container-narrow max-w-3xl text-center">
          <Icon name="heart" className="w-12 h-12 text-red-500 mx-auto" strokeWidth={1.5} />
          <h2 className="heading-2 mt-4">Happy to Be Patna's Trusted AC Service</h2>
          <p className="text-gray-600 mt-4 text-lg">
            These reviews motivate our team to keep raising the bar. We don't rest until you're 100% satisfied.
          </p>
        </div>
      </section>

      <CTASection
        title="Become Our Next Happy Customer"
        subtitle="Book your AC service today and experience the difference."
      />
    </>
  );
}
