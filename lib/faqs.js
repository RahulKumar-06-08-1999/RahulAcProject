// 20+ FAQs grouped by topic. The /faq page renders all of them.

export const faqCategories = [
  {
    category: "AC Repair",
    items: [
      {
        q: "How quickly can you repair my AC in Patna?",
        a: "We offer same-day service across most of Patna. For emergency calls, our technician usually reaches within 1–3 hours.",
      },
      {
        q: "Do you repair all AC brands?",
        a: "Yes. We service Daikin, Voltas, LG, Samsung, Blue Star, Hitachi, Carrier, Whirlpool, Lloyd, Panasonic, O General, Mitsubishi, Toshiba, Haier, Godrej, IFB and more.",
      },
      {
        q: "How much does AC repair cost in Patna?",
        a: "It depends on the issue. Basic service starts at ₹399, gas refilling from ₹2,000, PCB repair from ₹1,500, compressor replacement from ₹6,500. We always share an estimate before starting work.",
      },
      {
        q: "Do you provide warranty on repair work?",
        a: "Yes. We provide 30–90 days warranty on repair work and up to 1 year on major parts like compressor and PCB.",
      },
    ],
  },
  {
    category: "AC Installation",
    items: [
      {
        q: "What is included in AC installation?",
        a: "Wall mounting, bracket, copper pipe up to 3 metres, insulation, drainage, electrical wiring, vacuum and gas pressure check. Extra piping is charged per metre.",
      },
      {
        q: "How long does AC installation take?",
        a: "A standard split AC installation takes 2–3 hours. Window AC installation takes 30–60 minutes.",
      },
      {
        q: "Do you uninstall the old AC?",
        a: "Yes. We provide AC uninstallation and safe disposal of your old unit at minimal cost.",
      },
      {
        q: "Will you provide copper piping?",
        a: "Yes, we bring insulation-coated copper pipe up to 3 metres. Extra length is charged at a fair per-metre rate.",
      },
    ],
  },
  {
    category: "AC Gas Filling",
    items: [
      {
        q: "How do I know my AC needs gas refilling?",
        a: "Warm air, ice on copper pipe, water leakage from indoor unit, frequent auto-cut, and rising electricity bills are common signs.",
      },
      {
        q: "Which refrigerant do you use?",
        a: "We refill R-32, R-410A and R-22 depending on your AC model. The nameplate on the unit specifies the correct gas.",
      },
      {
        q: "How much gas does my AC need?",
        a: "1 ton = ~700g, 1.5 ton = ~900g, 2 ton = ~1.1kg. We always check the manufacturer's specification before refilling.",
      },
      {
        q: "Do you fix gas leaks?",
        a: "Yes. We perform leak detection, fix the leak, vacuum the system and then refill gas. Refilling without fixing a leak is a waste.",
      },
    ],
  },
  {
    category: "Annual Maintenance Contract (AMC)",
    items: [
      {
        q: "What does the AMC include?",
        a: "AMC includes 2–3 scheduled services per year (filter cleaning, coil wash, drain cleaning, electrical check) plus discounts on gas refilling and repairs.",
      },
      {
        q: "How much does AMC cost?",
        a: "AMC starts at ₹1,999/year for 1 split AC. We also offer multi-AC and commercial plans. Contact us for a custom quote.",
      },
      {
        q: "Is gas refilling included in AMC?",
        a: "AMC plans include minor gas top-up or significant discounts on full refills. Terms vary by plan.",
      },
    ],
  },
  {
    category: "Emergency Service",
    items: [
      {
        q: "Do you provide 24x7 emergency AC service in Patna?",
        a: "We provide emergency service from 8 AM to 9 PM every day. For night emergencies, you can WhatsApp us and we will respond as soon as possible.",
      },
      {
        q: "What if my AC stops cooling at night?",
        a: "WhatsApp or call us. If a technician is available, we will dispatch immediately. Otherwise, we prioritise your call the next morning.",
      },
    ],
  },
  {
    category: "Pricing & Service",
    items: [
      {
        q: "Do you charge a visiting fee?",
        a: "A nominal inspection fee of ₹199–₹299 applies if you do not proceed with the service. If you proceed, the inspection is free.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Cash, UPI (Google Pay, PhonePe, Paytm), bank transfer and cards (for AMC plans).",
      },
      {
        q: "Do you provide a bill / invoice?",
        a: "Yes. We always provide a proper GST-compliant bill with itemised charges and warranty details.",
      },
      {
        q: "Are spare parts original?",
        a: "Yes. We use only genuine OEM parts with manufacturer warranty. No duplicates, no refurbished parts.",
      },
    ],
  },
];

// Flat list for schema.org FAQPage markup
export const allFaqs = faqCategories.flatMap((c) => c.items);
