"use client";

import AnimatedSection from "./AnimatedSection";
import { Users, Maximize } from "lucide-react";

const rooms = [
  {
    title: "Deluxe Room",
    description: "Perfect for couples with valley views and modern comfort.",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    price: 3999,
    guests: 2,
    size: 350
  },
  {
    title: "Family Suite",
    description: "Spacious accommodation for families with stunning views.",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    price: 5999,
    guests: 4,
    size: 500
  },
  {
    title: "Premium Suite",
    description: "Luxury option with panoramic views and exclusive amenities.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    price: 7999,
    guests: 3,
    size: 600
  }
];

export default function Rooms() {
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
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4 tracking-tight">
              Comfort & Luxury
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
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
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${room.image}')` }}
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{room.title}</h3>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-primary-600">₹{room.price}</p>
                      <p className="text-xs text-gray-500">per night</p>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 font-light">{room.description}</p>

                  {/* Stats Bar */}
                  <div className="flex items-center justify-between py-4 px-4 bg-gray-50 mb-6">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Users size={18} />
                      <span className="text-sm">{room.guests} Guests</span>
                    </div>
                    <div className="w-px h-6 bg-gray-300" />
                    <div className="flex items-center gap-2 text-gray-700">
                      <Maximize size={18} />
                      <span className="text-sm">{room.size} Sq Ft</span>
                    </div>
                  </div>

                  {/* Button */}
                  <button className="w-full py-3 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-semibold transition-all uppercase tracking-wider text-sm">
                    Reserve Now
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
