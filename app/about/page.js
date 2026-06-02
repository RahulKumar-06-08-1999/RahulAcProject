import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema } from "@/lib/schema";
import { Icon } from "@/components/Icons";

export const metadata = {
  title: "About Us | 20+ Years AC Repair Experience in Patna",
  description:
    "Founded in 2005 by Rahul Kumar with 20+ years of hands-on AC service experience. Meet the trusted team serving 10,000+ customers across Patna, Bihar.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
        ])}
      />
      <PageHeader
        eyebrow="About Us"
        title="20+ Years of Trusted AC Service in Patna"
        subtitle="A family-run business built on honesty, expertise, and customer-first values."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />

      {/* Story */}
      <section className="section bg-white">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="eyebrow">Our Story</span>
              <h2 className="heading-2 mt-3">Built on 20+ Years of Hands-on Experience</h2>
              <p className="text-gray-600 mt-4 leading-relaxed">
                Founded in 2005 by {siteConfig.founder.name}, our company began as a one-man operation
                with a simple promise: honest pricing, expert work, and treating every customer like family.
              </p>
              <p className="text-gray-600 mt-3 leading-relaxed">
                Two decades later, we've grown into a team of {siteConfig.stats.expertTechnicians} trained
                technicians, served over {siteConfig.stats.customersServed} happy customers across
                Patna, and become the go-to AC service for homes, offices, clinics, hotels and shops.
              </p>
              <p className="text-gray-600 mt-3 leading-relaxed">
                Despite the growth, our core values haven't changed. Every job — big or small — still gets
                the same attention to detail, the same transparent pricing, and the same 1-year workmanship
                guarantee we started with in 2005.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-white rounded-2xl p-8 shadow-card">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-primary-600 text-white flex items-center justify-center mx-auto text-3xl font-bold">
                  {siteConfig.founder.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mt-4">{siteConfig.founder.name}</h3>
                <p className="text-primary-600 font-semibold">Founder & Lead Technician</p>
                <p className="text-sm text-gray-500 mt-1">{siteConfig.founder.experience} Experience</p>
                <p className="text-gray-600 text-sm mt-4 leading-relaxed">
                  {siteConfig.founder.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-tight bg-primary-50">
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: siteConfig.stats.yearsExperience, l: "Years Experience" },
              { n: siteConfig.stats.customersServed, l: "Happy Customers" },
              { n: siteConfig.stats.expertTechnicians, l: "Expert Technicians" },
              { n: siteConfig.stats.serviceAreas, l: "Service Areas" },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-card">
                <div className="text-3xl md:text-4xl font-bold text-primary-600">{s.n}</div>
                <div className="text-sm text-gray-600 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Approach */}
      <section className="section bg-white">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">What Drives Us</span>
            <h2 className="heading-2 mt-3">Mission, Vision & Values</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "zap",
                title: "Our Mission",
                text: "To deliver fast, transparent, and expert AC service to every home and business in Patna — at a fair price.",
              },
              {
                icon: "snowflake",
                title: "Our Vision",
                text: "To be Bihar's most trusted AC service brand — known for honesty, expertise and lifetime customer relationships.",
              },
              {
                icon: "heart",
                title: "Customer First",
                text: "We don't upsell, we don't cut corners, and we don't rest until you're 100% satisfied. That's our promise.",
              },
            ].map((c, i) => (
              <div key={i} className="card card-hover text-center">
                <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mx-auto">
                  <Icon name={c.icon} className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mt-4">{c.title}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-gray-50">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Our Team</span>
            <h2 className="heading-2 mt-3">Skilled Technicians You Can Trust</h2>
            <p className="text-gray-600 mt-4 text-lg">
              Every technician is background-verified, professionally trained, and has a minimum of 5 years on-the-job experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Rahul Kumar",  role: "Founder & Lead Technician", exp: "20+ Years" },
              { name: "Sanjay Prasad", role: "Senior Technician",        exp: "12+ Years" },
              { name: "Amit Sharma",   role: "AC Installation Specialist",exp: "8+ Years" },
              { name: "Manoj Kumar",   role: "AC Repair Expert",          exp: "10+ Years" },
              { name: "Vijay Singh",   role: "Window & Split AC Expert",  exp: "7+ Years" },
              { name: "Prakash Roy",   role: "Commercial AC Specialist",  exp: "9+ Years" },
            ].map((p, i) => (
              <div key={i} className="card card-hover text-center">
                <div className="w-20 h-20 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center mx-auto text-2xl font-bold">
                  {p.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-bold text-gray-900 mt-4">{p.name}</h3>
                <div className="text-sm text-primary-600 font-semibold">{p.role}</div>
                <div className="text-xs text-gray-500 mt-1">Experience: {p.exp}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Experience the Difference?"
        subtitle="Join 10,000+ Patna customers who trust us for honest, expert AC service."
      />
    </>
  );
}
