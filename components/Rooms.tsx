"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import { Users } from "lucide-react";

const rooms = [
  {
    title: "Deluxe Room",
    description: "Perfect for couples with valley views and modern comfort.",
    image: "/images/rooms/deluxe/deluxe-room.jpeg",
    price: 0, 
    guests: 2
  },
  {
    title: "Super Deluxe Room",
    description: "Spacious accommodation for families with stunning views.",
    image: "/images/rooms/family/family-room.jpeg",
    price: 0,  
    guests: 4
  },
  {
    title: "Standard Room",
    description: "Luxury option with panoramic views and exclusive amenities.",
    image: "/images/rooms/standard/standard-room.jpeg",
    price: 0,
    guests: 3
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
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{room.title}</h3>
                    <div className="text-right">
                      {!!room.price && (
                        <>
                          <p className="text-3xl font-bold text-primary-600">₹{room.price}</p>
                          <p className="text-xs text-gray-500">per night</p>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 font-light">{room.description}</p>

                  {/* Stats Bar */}
                  <div className="flex items-center justify-center py-4 px-4 bg-gray-50 mb-6">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Users size={18} />
                      <span className="text-sm">{room.guests} Guests</span>
                    </div>
                  </div>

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
      </div>
    </section>
  );
}
