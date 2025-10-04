"use client";

import AnimatedSection from "./AnimatedSection";
import { Star, Mountain, Utensils, MapPin } from "lucide-react";

const features = [
  {
    icon: Utensils,
    title: "Mountain View Restaurant",
    description:
      "Experience authentic Pahadi cuisine with breathtaking views. Our restaurant offers a perfect blend of local flavors & comfort."
  },
  {
    icon: Mountain,
    title: "Hiking Trails",
    description:
      "Explore scenic mountain trails with our expert guides. From easy walks to challenging treks, discover the natural beauty of Kanatal."
  },
  {
    icon: MapPin,
    title: "Local Attractions",
    description:
      "Visit nearby temples, lakes, and forests. We help you experience the best of Uttarakhand with curated tours and local insights."
  }
];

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
                  Welcome to MountAura
                </span>
              </div>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight leading-tight">
              Where Mountains
              <br />
              Meet Memories
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 font-light">
              Experience tranquility and adventure in the majestic hills of Kanatal, Uttarakhand
            </p>

            {/* Rating */}
            <div className="flex items-center justify-center gap-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="fill-accent-400 text-accent-400" size={22} />
                ))}
              </div>
              <div className="text-left border-l border-gray-300 pl-3">
                <p className="text-lg font-bold text-gray-900">4.9 / 5.0</p>
                <p className="text-xs text-gray-500">2,500+ reviews</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <AnimatedSection key={feature.title} delay={index * 0.15}>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-6">
                  <feature.icon className="text-primary-600" size={36} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed font-light">{feature.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Large Image Section */}
        <AnimatedSection delay={0.5}>
          <div className="mt-24 grid lg:grid-cols-2 gap-8">
            <div className="relative h-[600px] rounded-none overflow-hidden shadow-2xl group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80')"
                }}
              />
            </div>
            <div className="relative h-[600px] rounded-none overflow-hidden shadow-2xl group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80')"
                }}
              />
            </div>
          </div>
        </AnimatedSection>

        {/* Description */}
        <AnimatedSection delay={0.7}>
          <div className="mt-20 text-center max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light">
              Nestled in the serene hills of Kanatal, MountAura Dine & Stay offers a perfect blend
              of comfort, scenic beauty, and warm hospitality. Whether you&apos;re seeking
              adventure, a romantic getaway, or a peaceful retreat, MountAura welcomes you with open
              arms.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
