import Hero from "@/components/Hero";
import TrustIndicators from "@/components/TrustIndicators";
import ServicesOverview from "@/components/ServicesOverview";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import { allFaqs, faqCategories } from "@/lib/faqs";
import { breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

// Pre-pick 6 most relevant FAQs for the home page
const homeFaqs = [
  faqCategories[0].items[0],   // Repair response time
  faqCategories[0].items[2],   // Repair cost
  faqCategories[1].items[0],   // Installation includes
  faqCategories[2].items[0],   // Signs of gas refill
  faqCategories[3].items[1],   // AMC cost
  faqCategories[5].items[0],   // Visiting fee
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", href: "/" }]),
          // FAQ schema for the home page FAQs
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaqs.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
        ]}
      />

      <Hero />
      <TrustIndicators />
      <ServicesOverview />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials limit={6} />
      <FAQSection
        items={homeFaqs}
        title="Quick Answers"
        subtitle="The questions we hear most often from Patna customers."
      />
      <FinalCTA />
    </>
  );
}
