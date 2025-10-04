"use client";

import AnimatedSection from "./AnimatedSection";
import {
  Utensils,
  Flame,
  Sunrise,
  Footprints,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Wind,
  Shield
} from "lucide-react";

const facilities = [
  {
    icon: Utensils,
    title: "Authentic Dining",
    description: "Pahadi & Indian cuisine"
  },
  {
    icon: Flame,
    title: "Bonfire Evenings",
    description: "Outdoor seating & music"
  },
  {
    icon: Sunrise,
    title: "Mountain Views",
    description: "Sunrise & sunset panoramas"
  },
  {
    icon: Footprints,
    title: "Guided Treks",
    description: "Local trails & adventures"
  },
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description: "High-speed internet"
  },
  {
    icon: Car,
    title: "Parking",
    description: "Secure vehicle parking"
  },
  {
    icon: Coffee,
    title: "Room Service",
    description: "24/7 availability"
  },
  {
    icon: Wind,
    title: "Valley Breeze",
    description: "Natural ventilation"
  }
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-32 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-primary-600 uppercase tracking-widest text-sm font-semibold mb-4">
              What We Offer
            </p>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
              Amenities & Facilities
            </h2>
            <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
              Everything you need for a comfortable and memorable mountain escape
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <AnimatedSection key={facility.title} delay={index * 0.08}>
              <div className="bg-gray-50 hover:bg-white p-8 border border-gray-200 hover:border-primary-600 transition-all duration-300 group h-full">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary-100 group-hover:bg-primary-600 rounded-full flex items-center justify-center mb-5 transition-all duration-300">
                    <facility.icon
                      className="text-primary-600 group-hover:text-white transition-colors duration-300"
                      size={28}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{facility.title}</h3>
                  <p className="text-sm text-gray-600 font-light">{facility.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Additional Info Banner */}
        <AnimatedSection delay={0.6}>
          <div className="mt-16 bg-primary-600 text-white p-10 text-center">
            <h3 className="text-3xl font-bold mb-4">Need Something Special?</h3>
            <p className="text-lg font-light mb-6 max-w-2xl mx-auto">
              We offer customized packages for special occasions, corporate events, and extended
              stays. Contact us to learn more.
            </p>
            <button className="px-8 py-3 bg-white text-primary-600 hover:bg-gray-100 font-semibold transition-all uppercase tracking-wider text-sm">
              Request Custom Package
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
