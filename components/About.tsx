"use client";

import AnimatedSection from "./AnimatedSection";
import { Mountain, Utensils, MapPin, Star } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <AnimatedSection>
          <div className="text-center mb-20">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-3 px-6 py-3 border border-primary-600/30 rounded-full">
                <Mountain className="text-primary-600" size={20} />
                <span className="text-primary-600 font-medium tracking-wide">
                  Welcome to Mount Aura
                </span>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
              Where Mountains
              <br />
              Meet Memories
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto font-light">
              Experience tranquility and adventure in the majestic hills of Kanatal, Uttarakhand
            </p>

            {/* Rating */}
            <div className="mt-5 flex items-center justify-center gap-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="fill-accent-400 text-accent-400" size={22} />
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Description */}
        <AnimatedSection delay={0.7}>
          <div className="mt-20 text-center max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light">
              Nestled in the serene hills of Kanatal, Mount Aura Stay & Dine offers a perfect blend
              of comfort, scenic beauty, and warm hospitality. Whether you&apos;re seeking
              adventure, a romantic getaway, or a peaceful retreat, Mount Aura welcomes you with open
              arms.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
