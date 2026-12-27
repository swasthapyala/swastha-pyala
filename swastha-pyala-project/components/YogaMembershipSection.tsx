cat << 'EOF' > components/YogaMembershipSection.tsx
"use client";

import React, { useState } from "react";

const PLANS = [
  {
    id: "monthly",
    name: "प्रारंभ (Monthly)",
    price: "₹2,499",
    kadhaValue: "₹1,800 काढ़ा शामिल (30 दिन)",
    daily: "~₹83/दिन",
    badge: "Most Popular",
  },
  {
    id: "quarterly",
    name: "साधना (Quarterly)",
    price: "₹6,999",
    kadhaValue: "₹5,400 काढ़ा शामिल (90 दिन)",
    daily: "~₹77/दिन",
  },
  {
    id: "half-yearly",
    name: "संकल्प (Half-Yearly)",
    price: "₹12,999",
    kadhaValue: "₹10,800 काढ़ा शामिल (180 दिन)",
    daily: "~₹72/दिन",
  },
  {
    id: "yearly",
    name: "स्वास्थ्य रक्षा (Yearly)",
    price: "₹23,999",
    kadhaValue: "₹21,600 काढ़ा शामिल (360 दिन)",
    daily: "~₹66/दिन",
    badge: "Best Value",
  },
];

export default function YogaMembershipSection() {
  const [selectedPlan, setSelectedPlan] = useState(PLANS[0]);

  const waUrl = (planName: string, price: string) => {
    const msg = encodeURIComponent(
      `नमस्ते Swastha Pyala Wellness Café, मुझे Morning Yoga (6-7 AM) + Free Kadha के लिए ${planName} (${price}) ज्वाइन करना है।`
    );
    return `https://wa.me/917987011696?text=${msg}`;
  };

  return (
    <section id="yoga-membership" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <span className="inline-block px-3 py-1 text-sm rounded-full bg-amber-100 text-amber-900">
          6:00–7:00 AM Yoga • 7:00 AM Fresh Kadha
        </span>
        <h2 className="text-3xl md:text-4xl font-serif mt-3">
          Become a Wellness Member
        </h2>
        <p className="mt-2 text-neutral-600">
          हर प्लान में ₹60/दिन के हिसाब से ताज़ा स्वास्थ्य रक्षा काढ़ा कॉम्प्लीमेंट्री।
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="#plans-grid"
            className="px-6 py-3 rounded-lg bg-orange-600 text-white font-medium hover:bg-orange-700"
          >
            Choose a Package
          </a>
          <a
            href={waUrl(selectedPlan.name, selectedPlan.price)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-teal-700 text-teal-800 font-medium hover:bg-teal-50"
          >
            Join Us on WhatsApp
          </a>
        </div>
      </div>

      <div id="plans-grid" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => {
          const isSelected = selectedPlan.id === plan.id;
          return (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan)}
              className={`cursor-pointer rounded-2xl border p-6 transition ${
                isSelected
                  ? "border-orange-600 ring-2 ring-orange-200 bg-white"
                  : "border-neutral-200 bg-white hover:border-teal-600"
              }`}
            >
              {plan.badge && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-teal-50 text-teal-800">
                  {plan.badge}
                </span>
              )}
              <h3 className="text-xl font-semibold mt-3">{plan.name}</h3>
              <p className="text-3xl font-bold mt-2">{plan.price}</p>
              <p className="text-sm text-orange-700 mt-1">{plan.kadhaValue}</p>
              <p className="text-xs text-neutral-500 mt-1">{plan.daily}</p>

              <a
                href={waUrl(plan.name, plan.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 block text-center w-full py-2.5 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800"
              >
                Book on WhatsApp
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
EOF
