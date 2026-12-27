"use client";

import React, { useState } from "react";

const PLANS = [
  {
    id: "monthly",
    title: "Monthly Plan",
    hindiName: "प्रारंभ (1 महीना)",
    price: "₹2,499",
    kadhaValue: "₹1,800 काढ़ा शामिल (30 दिन × ₹60)",
    yogaNet: "नेट योगा: ₹699/माह",
    perDay: "~₹83/दिन",
    badge: "Most Popular",
    featured: false,
  },
  {
    id: "quarterly",
    title: "Quarterly Plan",
    hindiName: "साधना (3 महीने)",
    price: "₹6,999",
    kadhaValue: "₹5,400 काढ़ा शामिल (90 दिन × ₹60)",
    yogaNet: "बचत: ₹498",
    perDay: "~₹77/दिन",
    badge: "Smart Choice",
    featured: false,
  },
  {
    id: "half-yearly",
    title: "Half-Yearly Plan",
    hindiName: "संकल्प (6 महीने)",
    price: "₹12,999",
    kadhaValue: "₹10,800 काढ़ा शामिल (180 दिन × ₹60)",
    yogaNet: "बचत: ₹1,995",
    perDay: "~₹72/दिन",
    badge: "Balanced",
    featured: false,
  },
  {
    id: "yearly",
    title: "Yearly Plan",
    hindiName: "स्वास्थ्य रक्षा (12 महीने)",
    price: "₹23,999",
    kadhaValue: "₹21,600 काढ़ा शामिल (360 दिन × ₹60)",
    yogaNet: "बचत: ₹5,989",
    perDay: "~₹66/दिन",
    badge: "Best Value",
    featured: true,
  },
];

export default function YogaMembershipSection() {
  const [selectedId, setSelectedId] = useState<string>("monthly");
  const selectedPlan = PLANS.find((p) => p.id === selectedId) ?? PLANS[0];

  const getWhatsAppLink = (plan: (typeof PLANS)[number]) => {
    const text = encodeURIComponent(
      `नमस्ते Swastha Pyala Wellness Café, मुझे Morning Yoga (6:00–7:00 AM) + Free स्वास्थ्य रक्षा काढ़ा (7:00 AM) के लिए ${plan.title} - ${plan.hindiName} (${plan.price}) ज्वाइन करना है।`
    );
    return `https://wa.me/917987011696?text=${text}`;
  };

  return (
    <section
      id="yoga-membership"
      className="py-16 px-4 bg-gradient-to-b from-amber-50/70 via-white to-teal-50/50"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-900 text-sm font-semibold">
            <span>Morning Yoga 6:00–7:00 AM</span>
            <span>•</span>
            <span>Free Kadha at 7:00 AM (₹60/day Value)</span>
          </div>

          <h2 className="mt-4 text-3xl md:text-5xl font-serif font-bold text-neutral-900">
            Choose a Wellness Package
          </h2>
          <p className="mt-3 text-neutral-600 text-base md:text-lg">
            हर सब्सक्रिप्शन में <strong>No Sugar, No Refined</strong> ताज़ा स्वास्थ्य रक्षा काढ़ा कॉम्प्लीमेंट्री।
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#membership-plans"
              className="px-6 py-3 rounded-xl bg-orange-600 text-white font-semibold shadow hover:bg-orange-700 transition"
            >
              Become a Member
            </a>
            <a
              href={getWhatsAppLink(selectedPlan)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-teal-800 text-white font-semibold shadow hover:bg-teal-900 transition"
            >
              Join Us ({selectedPlan.title} • {selectedPlan.price})
            </a>
          </div>
        </div>

        <div
          id="membership-plans"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PLANS.map((plan) => {
            const active = plan.id === selectedId;
            return (
              <div
                key={plan.id}
                onClick={() => setSelectedId(plan.id)}
                className={`relative cursor-pointer rounded-2xl p-6 flex flex-col justify-between transition border-2 ${
                  active
                    ? "border-orange-600 bg-white shadow-xl ring-4 ring-orange-100"
                    : plan.featured
                    ? "border-teal-700 bg-white shadow-md"
                    : "border-neutral-200 bg-white hover:border-orange-400"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-teal-50 text-teal-900 border border-teal-200">
                      {plan.badge}
                    </span>
                    {active && (
                      <span className="text-xs font-semibold text-orange-700">
                        Selected
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-neutral-900">
                    {plan.title}
                  </h3>
                  <p className="text-sm text-neutral-500">{plan.hindiName}</p>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-neutral-900">
                      {plan.price}
                    </span>
                    <span className="text-xs text-neutral-500">{plan.perDay}</span>
                  </div>

                  <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950 space-y-1">
                    <p className="font-semibold">{plan.kadhaValue}</p>
                    <p className="text-teal-900 font-medium">{plan.yogaNet}</p>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                    <li>✓ 6:00–7:00 AM Guided Yoga</li>
                    <li>✓ 7:00 AM Fresh Kadha Included</li>
                    <li>✓ No Sugar, No Refined Standard</li>
                  </ul>
                </div>

                <a
                  href={getWhatsAppLink(plan)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block w-full text-center py-3 rounded-xl font-semibold text-white bg-orange-600 hover:bg-orange-700 transition"
                >
                  Select &amp; Book on WhatsApp
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
