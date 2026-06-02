import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/lib/siteConfig";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Terms & Conditions | Patna AC Repair & Service",
  description: "Terms and conditions for using our website and AC services in Patna, Bihar.",
  alternates: { canonical: "/terms-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Terms & Conditions", href: "/terms-conditions" },
        ])}
      />
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="Last updated: January 2026"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="section bg-white">
        <div className="container-narrow max-w-3xl">
          <p className="text-gray-600">
            By accessing or using the website of {siteConfig.businessName} ("we", "our", "us"),
            you agree to be bound by these Terms & Conditions. If you do not agree, please do not
            use our website or services.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">1. Services</h3>
          <p className="text-gray-600 mt-2">
            We provide air-conditioner (AC) repair, installation, gas refilling, maintenance, and
            related services in Patna, Bihar and surrounding areas. All services are subject to
            availability and confirmation by our team.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">2. Booking & Cancellation</h3>
          <p className="text-gray-600 mt-2">
            Service bookings can be made by phone, WhatsApp, or through our website contact form.
            You may cancel or reschedule a booking up to 2 hours before the scheduled visit. A
            nominal inspection fee may apply for visits cancelled after the technician has been
            dispatched.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">3. Pricing & Payment</h3>
          <p className="text-gray-600 mt-2">
            All prices communicated before service are estimates based on the information provided.
            Final pricing may vary if additional issues are discovered during the visit, in which
            case we will always seek your approval before proceeding. Payment is due upon completion
            of service. We accept cash, UPI, and bank transfer.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">4. Warranty</h3>
          <p className="text-gray-600 mt-2">
            Repair work carries a 30 to 90 day warranty. New parts carry the manufacturer's warranty
            (typically 6 months to 1 year). Warranty does not cover physical damage, misuse, normal
            wear and tear, or issues caused by external factors (e.g., power surges, water damage).
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">5. Limitation of Liability</h3>
          <p className="text-gray-600 mt-2">
            We are not liable for any indirect, incidental, or consequential damages arising from
            the use of our services. Our total liability for any claim shall not exceed the amount
            paid by you for the specific service in question.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">6. Customer Responsibilities</h3>
          <p className="text-gray-600 mt-2">
            The customer is responsible for providing safe and reasonable access to the AC unit,
            ensuring a working power supply, and disclosing any pre-existing conditions or risks at
            the service location.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">7. Website Use</h3>
          <p className="text-gray-600 mt-2">
            The content on this website is for general information only. We reserve the right to
            modify, suspend, or discontinue any part of the website at any time without notice.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">8. Intellectual Property</h3>
          <p className="text-gray-600 mt-2">
            All content on this website (text, graphics, logos, images) is the property of
            {" "}{siteConfig.businessName} and protected by applicable copyright and trademark laws.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">9. Governing Law</h3>
          <p className="text-gray-600 mt-2">
            These terms are governed by the laws of India. Any disputes shall be subject to the
            exclusive jurisdiction of the courts in Patna, Bihar.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">10. Contact</h3>
          <p className="text-gray-600 mt-2">
            For any questions about these Terms & Conditions, please reach us at:
          </p>
          <ul className="list-none mt-3 text-gray-600 space-y-1">
            <li><strong>Email:</strong> {siteConfig.email}</li>
            <li><strong>Phone:</strong> {siteConfig.phoneDisplay}</li>
            <li><strong>Address:</strong> {siteConfig.address}</li>
          </ul>
        </div>
      </section>
    </>
  );
}
