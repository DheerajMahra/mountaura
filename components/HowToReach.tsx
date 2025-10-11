"use client";

import AnimatedSection from "./AnimatedSection";
import { Car, Plane, Train, MapPin } from "lucide-react";

export default function HowToReach() {
  const roadRoutes = [
    { from: "Delhi NCR", distance: "300 km", time: "5–6 hours drive" },
    { from: "Dehradun", distance: "70 km", time: "" },
    { from: "Rishikesh", distance: "65 km", time: "" },
    { from: "Mussoorie", distance: "40 km", time: "" }
  ];

  return (
    <section id="how-to-reach" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-primary-600 uppercase tracking-widest text-sm font-semibold mb-4">
              Plan Your Journey
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              How to Reach
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              Multiple convenient routes to reach your mountain paradise
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* By Road */}
          <AnimatedSection delay={0.1}>
            <div className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Car className="text-primary-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">By Road</h3>
              <div className="space-y-4">
                {roadRoutes.map((route, index) => (
                  <div key={index} className="border-l-2 border-primary-600 pl-4">
                    <div className="flex items-baseline gap-2">
                      <p className="font-semibold text-gray-900">{route.from}</p>
                      <span className="text-primary-600 font-bold">→</span>
                      <p className="text-gray-600 text-sm">Kanatal</p>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{route.distance}</p>
                    {route.time && (
                      <p className="text-xs text-gray-500 italic">{route.time}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* By Air */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Plane className="text-primary-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">By Air</h3>
              <div className="space-y-4">
                <div className="border-l-2 border-primary-600 pl-4">
                  <p className="font-semibold text-gray-900 mb-2">Nearest Airport</p>
                  <p className="text-gray-700">Jolly Grant Airport</p>
                  <p className="text-sm text-gray-600 mt-1">Dehradun (65 km)</p>
                </div>
                <div className="bg-primary-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 font-light">
                    Regular flights connect Dehradun with major cities like Delhi, Mumbai, and Bangalore.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* By Rail */}
          <AnimatedSection delay={0.3}>
            <div className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Train className="text-primary-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">By Rail</h3>
              <div className="space-y-4">
                <div className="border-l-2 border-primary-600 pl-4">
                  <p className="font-semibold text-gray-900 mb-2">Nearest Railway Station</p>
                  <p className="text-gray-700">Dehradun Railway Station</p>
                  <p className="text-sm text-gray-600 mt-1">75 km from Kanatal</p>
                </div>
                <div className="bg-primary-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 font-light">
                    Well connected with major cities. Taxis and local transport available from the station.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Map/Additional Info Card */}
        <AnimatedSection delay={0.4}>
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 items-center">
              <div className="p-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
                  <MapPin className="text-white" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Need Travel Assistance?</h3>
                <p className="text-white/90 text-lg font-light mb-8">
                  We can help arrange your transportation from Dehradun, Rishikesh, or nearby locations. 
                  Contact us for taxi services and travel planning.
                </p>
                <a
                  href="tel:+917011070889"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary-700 hover:bg-gray-100 font-bold transition-all uppercase tracking-wider text-sm shadow-xl"
                >
                  Call Us for Assistance
                </a>
              </div>
              <div className="hidden md:block h-full min-h-[300px] bg-white/10 p-12">
                <div className="h-full flex flex-col justify-center space-y-6">
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📍</span>
                    </div>
                    <div>
                      <p className="font-bold text-lg">Easy to Locate</p>
                      <p className="text-white/80 text-sm font-light">Well-marked route from main highway</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🚗</span>
                    </div>
                    <div>
                      <p className="font-bold text-lg">Parking Available</p>
                      <p className="text-white/80 text-sm font-light">Secure parking for all guests</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🗺️</span>
                    </div>
                    <div>
                      <p className="font-bold text-lg">24/7 Support</p>
                      <p className="text-white/80 text-sm font-light">Call us anytime for directions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

