"use client";

import AnimatedSection from "./AnimatedSection";
import { Clock, User, CreditCard, XCircle, Bed, Utensils, Cigarette, AlertCircle, ShieldAlert, Volume2, Shield } from "lucide-react";

const policies = [
  {
    icon: Clock,
    title: "Check-in & Check-out",
    items: [
      "Check-in Time: 2:00 PM",
      "Check-out Time: 11:00 AM",
      "Early check-in and late check-out are subject to availability and may be chargeable"
    ]
  },
  {
    icon: User,
    title: "Identity Proof",
    items: [
      "All guests must present a valid government-issued photo ID at the time of check-in",
      "Local ID acceptance is as per hotel policy"
    ]
  },
  {
    icon: CreditCard,
    title: "Booking & Payment",
    items: [
      "Booking confirmation requires advance payment",
      "Remaining balance must be paid at the time of check-in"
    ]
  },
  {
    icon: XCircle,
    title: "Cancellation Policy",
    items: [
      "Peak season / New Year bookings are non-refundable",
      "Cancellation charges apply as per booking terms",
      "Please contact us for specific cancellation policies"
    ]
  },
  {
    icon: Bed,
    title: "Extra Bed & Mattress",
    items: [
      "Extra bed or mattress is provided on request and is chargeable",
      "Subject to availability"
    ]
  },
  {
    icon: Utensils,
    title: "Room Service & Meals",
    items: [
      "Room service timings are as per hotel schedule",
      "Complimentary breakfast is provided if included in the booking"
    ]
  },
  {
    icon: Cigarette,
    title: "Smoking & Alcohol",
    items: [
      "Smoking is not permitted inside",
      "Alcohol consumption is allowed only in permitted areas",
      "Illegal substances are strictly prohibited"
    ]
  },
  {
    icon: AlertCircle,
    title: "Child Policy",
    items: [
      "Children below 5 years: Complimentary stay",
      "Children aged 5-12 years: Extra charges may apply",
      "12 years & above: Considered as adults"
    ]
  },
  {
    icon: ShieldAlert,
    title: "Damage & Loss",
    items: [
      "Any damage to hotel property will be charged to the guest",
      "The hotel is not responsible for loss of personal belongings",
      "You can deposit your valuables at the reception counter"
    ]
  },
  {
    icon: Volume2,
    title: "Noise & Behaviour",
    items: [
      "Loud music and disturbance are not allowed after 10:00 PM",
      "The hotel reserves the right to cancel the stay in case of misbehavior"
    ]
  },
  {
    icon: Shield,
    title: "Safety Policy",
    items: [
      "Guests must follow all safety and fire regulations",
      "Emergency instructions must be followed strictly"
    ]
  }
];

export default function Policies() {
  return (
    <section id="policies" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-primary-600 uppercase tracking-widest text-sm font-semibold mb-4">
              Important Information
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Hotel Policy
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              Please read our policies carefully before booking your stay
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {policies.map((policy, index) => (
            <AnimatedSection key={policy.title} delay={index * 0.05}>
              <div className="bg-white p-6 h-full shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-full flex-shrink-0">
                    <policy.icon className="text-primary-600" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {policy.title}
                    </h3>
                    <ul className="space-y-2">
                      {policy.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-2 text-gray-600 font-light text-sm">
                          <span className="text-primary-600 mt-1 flex-shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
