import { Icon } from "./Icons";

const steps = [
  { num: "01", icon: "phone",   title: "Call Us",          desc: "Reach us by phone or WhatsApp. We respond within minutes." },
  { num: "02", icon: "cog",     title: "Book Service",     desc: "Confirm a convenient time slot — same-day visits available." },
  { num: "03", icon: "tools",   title: "Technician Visit", desc: "Our trained technician arrives, diagnoses and quotes upfront." },
  { num: "04", icon: "check",   title: "Problem Solved",   desc: "Repair completed, tested, and you get a warranty on the work." },
];

export default function HowItWorks() {
  return (
    <section className="section bg-white">
      <div className="container-narrow">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">How It Works</span>
          <h2 className="heading-2 mt-3">4 Simple Steps to Cool Comfort</h2>
          <p className="text-gray-600 mt-4 text-lg">
            Booking AC service in Patna has never been this easy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((s, i) => (
            <div key={i} className="relative">
              <div className="card card-hover text-center h-full">
                <div className="text-5xl font-bold text-primary-100 absolute top-4 right-4 select-none">
                  {s.num}
                </div>
                <div className="w-14 h-14 rounded-full bg-primary-600 text-white flex items-center justify-center mx-auto relative z-10">
                  <Icon name={s.icon} className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mt-4">{s.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
