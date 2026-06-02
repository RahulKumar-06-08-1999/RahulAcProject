import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { siteConfig, phoneLink, whatsappLink } from "@/lib/siteConfig";
import { Icon } from "@/components/Icons";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";

export const metadata = {
  title: "Contact Us | AC Service Patna | Call or WhatsApp Now",
  description:
    "Get in touch with Patna's most trusted AC service team. Call, WhatsApp, or fill our form for fast callback. Same-day service across Patna, Bihar.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />

      <PageHeader
        eyebrow="Contact Us"
        title="Get in Touch with Patna's AC Experts"
        subtitle="We're available 7 days a week. Reach out by phone, WhatsApp, or send us a message below."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="section bg-white">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-4">
              <div className="card">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                    <Icon name="phone" className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-semibold uppercase">Call Us</div>
                    <a href={phoneLink()} className="block font-bold text-gray-900 text-lg hover:text-primary-600 transition">
                      {siteConfig.phoneDisplay}
                    </a>
                    <div className="text-xs text-gray-500 mt-1">Same-day service across Patna</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#d4f7df] text-[#1da851] flex items-center justify-center flex-shrink-0">
                    <Icon name="whatsapp" className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-semibold uppercase">WhatsApp</div>
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-bold text-gray-900 text-lg hover:text-[#1da851] transition"
                    >
                      {siteConfig.whatsappDisplay}
                    </a>
                    <div className="text-xs text-gray-500 mt-1">Fastest way to reach us</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                    <Icon name="mail" className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-semibold uppercase">Email</div>
                    <a href={`mailto:${siteConfig.email}`} className="block font-bold text-gray-900 break-all hover:text-primary-600 transition">
                      {siteConfig.email}
                    </a>
                    <div className="text-xs text-gray-500 mt-1">We respond within a few hours</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                    <Icon name="mapPin" className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-semibold uppercase">Address</div>
                    <div className="font-bold text-gray-900 text-sm">{siteConfig.address}</div>
                    <div className="text-xs text-gray-500 mt-1">Service across Patna & nearby areas</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                    <Icon name="clock" className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-semibold uppercase">Working Hours</div>
                    <ul className="text-sm text-gray-700 mt-1 space-y-0.5">
                      {siteConfig.hours.map((h) => (
                        <li key={h.day} className="flex justify-between gap-3">
                          <span>{h.day}</span>
                          <span className="font-semibold">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Section */}
      <section className="section-tight bg-gray-50">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="eyebrow">Find Us</span>
            <h2 className="heading-3 mt-3">Our Service Coverage</h2>
            <p className="text-gray-600 mt-2">We serve all of Patna and nearby areas within 30 km radius from Boring Road.</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-card bg-white p-2">
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14391.13454326584!2d85.10143891460833!3d25.612053978712716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58372370773d%3A0xc3f1a0e88383a8f6!2sBoring%20Rd%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1717325000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Rapid Seva Patna - Boring Road Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
