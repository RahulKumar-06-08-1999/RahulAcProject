import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/lib/siteConfig";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Privacy Policy | Patna AC Repair & Service",
  description: "Our privacy policy — how we collect, use and protect your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy-policy" },
        ])}
      />
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Last updated: January 2026"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="section bg-white">
        <div className="container-narrow max-w-3xl prose prose-gray">
          <p className="text-gray-600">
            This Privacy Policy describes how {siteConfig.businessName} ("we", "our", "us")
            collects, uses, and protects your information when you use our website or services.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">1. Information We Collect</h3>
          <p className="text-gray-600 mt-2">
            We may collect personal information that you voluntarily provide to us, including but not
            limited to: your name, phone number, email address, address, and details about the AC service
            you require. This information is collected when you fill out our contact form, call us, or
            message us on WhatsApp.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">2. How We Use Your Information</h3>
          <p className="text-gray-600 mt-2">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 mt-2 text-gray-600 space-y-1">
            <li>Provide and deliver AC repair, installation, and maintenance services you request</li>
            <li>Contact you about appointments, service updates, and follow-ups</li>
            <li>Send promotional communications (only with your consent)</li>
            <li>Improve our services and customer experience</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h3 className="font-bold text-gray-900 text-xl mt-8">3. Information Sharing</h3>
          <p className="text-gray-600 mt-2">
            We do not sell, trade, or otherwise transfer your personal information to third parties
            without your consent, except as necessary to provide our services (e.g., sharing your address
            with a technician) or as required by law.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">4. Data Security</h3>
          <p className="text-gray-600 mt-2">
            We implement reasonable security measures to protect your personal information. However,
            no method of transmission over the internet is 100% secure, and we cannot guarantee
            absolute security.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">5. Cookies</h3>
          <p className="text-gray-600 mt-2">
            Our website may use cookies and similar tracking technologies to enhance your browsing
            experience. You can choose to disable cookies through your browser settings.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">6. Your Rights</h3>
          <p className="text-gray-600 mt-2">
            You have the right to access, correct, or delete your personal information. To exercise
            these rights, please contact us at {siteConfig.email}.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">7. Changes to This Policy</h3>
          <p className="text-gray-600 mt-2">
            We may update this Privacy Policy from time to time. Any changes will be posted on this
            page with an updated revision date.
          </p>

          <h3 className="font-bold text-gray-900 text-xl mt-8">8. Contact Us</h3>
          <p className="text-gray-600 mt-2">
            If you have any questions about this Privacy Policy, please contact us at:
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
