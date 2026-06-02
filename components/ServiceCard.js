import Link from "next/link";
import { Icon } from "./Icons";

export default function ServiceCard({ service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card card-hover group flex flex-col h-full"
    >
      <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
        <Icon name={service.icon} className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mt-4 group-hover:text-primary-700 transition">
        {service.name}
      </h3>
      <p className="text-sm text-gray-600 mt-2 flex-1">{service.short}</p>
      <span className="inline-flex items-center gap-1 text-primary-600 font-semibold text-sm mt-4 group-hover:gap-2 transition-all">
        Learn more <Icon name="arrow" className="w-4 h-4" />
      </span>
    </Link>
  );
}
