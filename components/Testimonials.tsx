"use client";

import AnimatedSection from "./AnimatedSection";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dheeraj Mahra",
    location: "New Delhi, India",
    rating: 5,
    text: "Great place with a great view. Food was good too. You will enjoy the stay for sure!",
    initials: "DM",
    bgColor: "from-pink-400 to-rose-500"
  },
  {
    name: "Rahul Singh",
    location: "New Delhi, India",
    rating: 5,
    text: "Amazing bonfire evenings and delicious Pahadi food. Highly recommended!",
    initials: "RS",
    bgColor: "from-blue-400 to-indigo-500"
  },
  {
    name: "Aman Negi",
    location: "Rishikesh, India",
    rating: 5,
    text: "Hidden gem with magical sunrise views. Will definitely return!",
    initials: "AN",
    bgColor: "from-purple-400 to-violet-500"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Hand-drawn style background pattern - Fills entire section */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23000000' stroke-width='1.5'%3E%3Cpath d='M20 15L22 23L27 17L25 27L35 26L27 31L32 39L25 35L24 43L20 33L13 39L18 31L10 29L18 25L13 17L20 24L20 15Z' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cellipse cx='75' cy='25' rx='10' ry='8' stroke-linecap='round'/%3E%3Cpath d='M75 33L72 38V33' stroke-linecap='round'/%3E%3Cpath d='M55 70C55 70 47 65 47 58C47 54 49 52 52 52C54 52 56 53 57 55C58 53 60 52 62 52C65 52 67 54 67 58C67 65 57 70 57 70Z' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M80 75L82 83L87 77L85 87L95 86L87 91L92 99L85 95L84 103L80 93L73 99L78 91L70 89L78 85L73 77L80 84L80 75Z' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "100px 100px"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <AnimatedSection>
          <div className="text-center mb-12">
            <p className="text-primary-600 uppercase tracking-widest text-sm font-semibold mb-3">
              Testimonials
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              What Our Guests Say
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              Hear from our happy guests about their experience
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.name} delay={index * 0.15}>
              <div className="bg-white p-6 shadow-xl hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="fill-accent-400 text-accent-400" size={18} />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-base mb-6 leading-relaxed font-light flex-grow">
                  &quot;{testimonial.text}&quot;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.bgColor} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="text-white font-bold text-lg">{testimonial.initials}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-base">{testimonial.name}</p>
                    <p className="text-xs text-gray-500 font-light">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA Section */}
        <AnimatedSection delay={0.5}>
          <div className="mt-20 text-center">
            <p className="text-gray-600 text-lg font-light mb-8">
              Want to share your experience with us?
            </p>
            <a
              href="https://www.google.com/travel/search?q=Mount%20Aura%20Stay%20%26%20Dine&g2lb=4965990%2C72317059%2C72414906%2C72471280%2C72485658%2C72560029%2C72573224%2C72647020%2C72686036%2C72803964%2C72882230%2C72958624%2C73059275%2C73064764%2C73107089%2C73169520%2C73192290%2C73212427&hl=en-IN&gl=in&cs=1&ssta=1&ts=CAEaKwopEicyJTB4MzkwOGUxMWZjNTY4OTQ5NToweDljZTViZGZiZDA5NzIzODc&qs=CAEyFENnc0loOGZjaEwyXzdfS2NBUkFCOAI&ap=ugEHcmV2aWV3cw&ictx=111&ved=0CAAQ5JsGahcKEwiAjbnjjN2RAxUAAAAAHQAAAAAQBA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-all uppercase tracking-wider text-sm"
            >
              Write a Review
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
