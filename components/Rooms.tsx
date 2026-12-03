"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import { Info, Bed } from "lucide-react";

const EXTRA_BED_PRICE = 700;

// Festive-season notice shows automatically from 15 Nov to 5 Jan every year.
function isFestiveSeason(date = new Date()) {
  const month = date.getMonth(); // 0 = Jan, 10 = Nov, 11 = Dec
  const day = date.getDate();
  return (month === 10 && day >= 15) || month === 11 || (month === 0 && day <= 5);
}

const rooms = [
  {
    title: "Standard Room",
    description: "Comfortable stay with valley views and essential amenities.",
    image: "/images/rooms/standard/standard-room.jpeg",
    price: 3399
  },
  {
    title: "Deluxe Room",
    description: "Perfect for couples with valley views and modern comfort.",
    image: "/images/rooms/deluxe/deluxe-room.jpeg",
    price: 4100
  },
  {
    title: "Triple Family Room",
    description: "Spacious accommodation for families with stunning views.",
    image: "/images/rooms/super-deluxe/super-deluxe.jpeg",
    price: 5299
  }
];

export default function Rooms() {
  // Checked in the visitor's browser so the notice follows today's date, not the build date.
  const [showFestiveNotice, setShowFestiveNotice] = useState(false);
  useEffect(() => setShowFestiveNotice(isFestiveSeason()), []);

  return (
    <section id="rooms" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-20">
            <div className="inline-block mb-6">
              <span className="text-primary-600 font-medium tracking-wide text-sm uppercase">
                Our Rooms
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Comfort & Luxury
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto font-light">
              Choose from our carefully designed accommodations for an unforgettable stay
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {rooms.map((room, index) => (
            <AnimatedSection key={room.title} delay={index * 0.15}>
              <div className="bg-white group hover:shadow-2xl transition-all duration-500">
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{room.title}</h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <p className="text-2xl font-bold text-primary-600">
                      ₹{room.price.toLocaleString("en-IN")}
                    </p>
                    <span className="text-sm text-gray-500">+ taxes / night</span>
                  </div>

                  <p className="text-gray-600 mb-6 font-light">{room.description}</p>

                  {/* Button */}
                  <a
                    href={`https://wa.me/917011070889?text=Hi, I want to book the ${encodeURIComponent(room.title)} at Mount Aura Stay & Dine.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-semibold transition-all uppercase tracking-wider text-sm text-center"
                  >
                    Reserve Now
                  </a>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Pricing notes */}
        <AnimatedSection delay={0.3}>
          <div className="mt-10 space-y-3 max-w-3xl mx-auto">
            {showFestiveNotice && (
              <div
                role="note"
                className="flex items-start gap-3 border-l-4 border-amber-500 bg-amber-50 p-4 text-amber-900"
              >
                <Info size={20} className="mt-0.5 shrink-0 text-amber-600" />
                <p className="text-sm">
                  <span className="font-semibold">Christmas &amp; New Year:</span> Room rates may be
                  higher between 24 Dec and 2 Jan. Please contact us on WhatsApp for the latest
                  festive-season rates.
                </p>
              </div>
            )}
            <div className="flex items-start gap-3 border-l-4 border-primary-600 bg-white p-4 text-gray-700">
              <Bed size={20} className="mt-0.5 shrink-0 text-primary-600" />
              <p className="text-sm">
                <span className="font-semibold">Extra bed:</span> ₹{EXTRA_BED_PRICE} per night, available
                on request (subject to availability).
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
