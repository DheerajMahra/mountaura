"use client";

import AnimatedSection from "./AnimatedSection";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-primary-600 uppercase tracking-widest text-sm font-semibold mb-4">
              Contact Us
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              We&apos;re here to help plan your perfect mountain escape. Reach out to us anytime!
            </p>
          </div>
        </AnimatedSection>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <AnimatedSection delay={0.1}>
            <div className="bg-primary-50 p-8 text-center hover:shadow-lg transition-all duration-300 h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-6">
                <Phone className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Call Us</h3>
              <a
                href="tel:+917011070889"
                className="text-primary-600 hover:text-primary-700 transition-colors text-lg font-semibold"
              >
                +91-70110 70889
              </a>
              <p className="text-sm text-gray-600 mt-2 font-light">Available 24/7</p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="bg-primary-50 p-8 text-center hover:shadow-lg transition-all duration-300 h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-6">
                <Mail className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Email Us</h3>
              <a
                href="mailto:info@mountaurakanatal.com"
                className="text-primary-600 hover:text-primary-700 transition-colors text-lg font-semibold break-all"
              >
                info@mountaurakanatal.com
              </a>
              <p className="text-sm text-gray-600 mt-2 font-light">Quick response</p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="bg-primary-50 p-8 text-center hover:shadow-lg transition-all duration-300 h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-6">
                <MapPin className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Visit Us</h3>
              <p className="text-gray-700 text-base font-semibold">MountAura Stay & Dine</p>
              <p className="text-gray-600 text-sm mt-2 font-light">Near Main Road, Kanatal</p>
              <p className="text-gray-600 text-sm font-light">Uttarakhand – 249145</p>
            </div>
          </AnimatedSection>
        </div>

        {/* WhatsApp CTA Section */}
        <AnimatedSection delay={0.6}>
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-2xl overflow-hidden mb-16">
            <div className="grid md:grid-cols-2 items-center">
              <div className="p-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
                  <MessageSquare className="text-white" size={40} />
                </div>
                <h3 className="text-4xl font-bold text-white mb-4">Book Instantly via WhatsApp</h3>
                <p className="text-white/90 text-lg font-light mb-8">
                  Get instant replies, check availability, and book your stay directly through
                  WhatsApp. Our team is ready to assist you 24/7.
                </p>
                <a
                  href="https://wa.me/917011070889"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-green-700 hover:bg-gray-100 font-bold transition-all uppercase tracking-wider text-sm shadow-xl"
                >
                  <MessageSquare size={24} />
                  Chat on WhatsApp
                </a>
              </div>
              <div className="hidden md:block h-full bg-white/10 p-12 relative overflow-hidden">
                {/* WhatsApp Background Pattern - Fills entire right section */}
                <div className="absolute inset-0 opacity-8">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1.5'%3E%3Cpath d='M20 15C20 13 21 12 23 12H37C39 12 40 13 40 15V28C40 30 39 31 37 31H26L20 35V31C18.5 31 20 30 20 28V15Z' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cline x1='24' y1='18' x2='34' y2='18' stroke-linecap='round'/%3E%3Cline x1='24' y1='22' x2='36' y2='22' stroke-linecap='round'/%3E%3Cpath d='M55 50L58 56L64 48' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='60' cy='60' r='8' stroke-linecap='round'/%3E%3Cpath d='M55 62L57 64L65 56' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/g%3E%3C/svg%3E")`,
                      backgroundSize: "80px 80px"
                    }}
                  />
                </div>

                <div className="space-y-6 relative z-10">
                  <div className="flex items-start gap-4 text-white">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-lg font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Click the Button</h4>
                      <p className="text-white/80 text-sm font-light">Tap to open WhatsApp chat</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 text-white">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-lg font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Share Your Dates</h4>
                      <p className="text-white/80 text-sm font-light">
                        Tell us when you plan to visit
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 text-white">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-lg font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Get Instant Confirmation</h4>
                      <p className="text-white/80 text-sm font-light">
                        Receive booking details immediately
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Map and Additional Info */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Map */}
          <AnimatedSection delay={0.4}>
            <div className="bg-gray-100 overflow-hidden shadow-xl h-[500px]">
              <iframe
                src="https://www.google.com/maps?q=MountAura+Stay+%26+Dine,+Near+Main+Road,+Kanatal,+Uttarakhand+249145&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MountAura Stay & Dine Location"
              />
            </div>
          </AnimatedSection>

          {/* Check-in Hours Card */}
          <AnimatedSection delay={0.5}>
            <div className="bg-gray-900 text-white p-12 h-[500px] flex flex-col justify-center">
              <Clock className="text-primary-400 mb-6" size={48} />
              <h3 className="text-3xl font-bold mb-6">Check-in Hours</h3>
              <div className="space-y-4 text-gray-300 font-light text-lg mb-8">
                <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                  <span>Check-in:</span>
                  <span className="font-semibold text-white">2:00 PM</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                  <span>Check-out:</span>
                  <span className="font-semibold text-white">11:00 AM</span>
                </div>
              </div>
              <div className="bg-primary-900/30 border-l-4 border-primary-500 p-4">
                <p className="text-sm text-gray-300 font-light">
                  Early check-in & late check-out available on request. Please contact us in
                  advance.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
