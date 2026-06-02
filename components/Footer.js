import Link from "next/link";
import { siteConfig, navLinks, phoneLink, whatsappLink } from "@/lib/siteConfig";
import { Icon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-narrow py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white">
                <Icon name="snowflake" className="w-6 h-6" strokeWidth={2} />
              </div>
              <div>
                <div className="font-bold text-white text-base">{siteConfig.shortName}</div>
                <div className="text-xs text-primary-300 font-semibold">20+ Years Experience</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              {siteConfig.description}
            </p>
            <div className="flex gap-2 mt-4">
              {siteConfig.social.facebook && (
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition"
                   aria-label="Facebook">
                  <span className="text-xs font-bold">f</span>
                </a>
              )}
              {siteConfig.social.instagram && (
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition"
                   aria-label="Instagram">
                  <span className="text-xs font-bold">IG</span>
                </a>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-primary-400 transition">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/ac-repair-patna" className="hover:text-primary-400 transition">AC Repair</Link></li>
              <li><Link href="/services/ac-installation-patna" className="hover:text-primary-400 transition">AC Installation</Link></li>
              <li><Link href="/services/ac-gas-filling-patna" className="hover:text-primary-400 transition">AC Gas Refilling</Link></li>
              <li><Link href="/services/ac-maintenance-patna" className="hover:text-primary-400 transition">AC Maintenance</Link></li>
              <li><Link href="/services/split-ac-service-patna" className="hover:text-primary-400 transition">Split AC Service</Link></li>
              <li><Link href="/services/window-ac-service-patna" className="hover:text-primary-400 transition">Window AC Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Icon name="phone" className="w-4 h-4 mt-0.5 text-primary-400 flex-shrink-0" />
                <a href={phoneLink()} className="hover:text-primary-400 transition">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="whatsapp" className="w-4 h-4 mt-0.5 text-primary-400 flex-shrink-0" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition">
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="mail" className="w-4 h-4 mt-0.5 text-primary-400 flex-shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary-400 transition break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="mapPin" className="w-4 h-4 mt-0.5 text-primary-400 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-primary-400 transition">Privacy Policy</Link>
            <Link href="/terms-conditions" className="hover:text-primary-400 transition">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
