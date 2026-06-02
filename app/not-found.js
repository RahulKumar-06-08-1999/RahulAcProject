import Link from "next/link";
import { siteConfig, phoneLink, whatsappLink } from "@/lib/siteConfig";
import { Icon } from "@/components/Icons";

export const metadata = {
  title: "Page Not Found | Patna AC Repair & Service",
  description: "The page you are looking for does not exist. Head back to our home page or contact us.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section bg-hero-gradient min-h-[60vh] flex items-center">
      <div className="container-narrow text-center">
        <div className="text-7xl md:text-9xl font-bold text-primary-200">404</div>
        <Icon name="snowflake" className="w-16 h-16 mx-auto text-primary-500 -mt-6 animate-float" strokeWidth={1.5} />
        <h1 className="heading-2 mt-4">Page Not Found</h1>
        <p className="text-gray-600 mt-3 max-w-md mx-auto">
          The page you are looking for may have moved or doesn't exist. Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <Link href="/" className="btn-primary">
            <Icon name="arrow" className="w-4 h-4 rotate-180" /> Back to Home
          </Link>
          <a href={phoneLink()} className="btn-whatsapp">
            <Icon name="phone" className="w-4 h-4" /> Call {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
