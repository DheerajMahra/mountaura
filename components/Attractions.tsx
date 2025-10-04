"use client";

import AnimatedSection from "./AnimatedSection";
import { MapPin } from "lucide-react";

const attractions = [
  {
    title: "Surkanda Devi Temple",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
    description: "Ancient temple with panoramic mountain views",
    distance: "8 km"
  },
  {
    title: "Tehri Lake",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80",
    description: "Stunning artificial reservoir for water sports",
    distance: "25 km"
  },
  {
    title: "Dhanaulti Eco Park",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    description: "Dense deodar forests and nature trails",
    distance: "15 km"
  },
  {
    title: "Kaudia Forest",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    description: "Peaceful woodland trails and birdwatching",
    distance: "5 km"
  },
  {
    title: "Jungle Safari",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    description: "Wildlife adventure and nature exploration",
    distance: "12 km"
  },
  {
    title: "Saur Village",
    image: "https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=800&q=80",
    description: "Mysterious abandoned village with history",
    distance: "10 km"
  }
];

export default function Attractions() {
  return (
    <section id="attractions" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-primary-600 uppercase tracking-widest text-sm font-semibold mb-4">
              Explore Kanatal
            </p>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
              Nearby Attractions
            </h2>
            <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
              Discover the natural wonders and cultural treasures around MountAura
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {attractions.map((attraction, index) => (
            <AnimatedSection key={attraction.title} delay={index * 0.1}>
              <div className="group bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${attraction.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Distance Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-2 flex items-center gap-2">
                    <MapPin size={16} className="text-primary-600" />
                    <span className="text-sm font-semibold text-gray-900">
                      {attraction.distance}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{attraction.title}</h3>
                  <p className="text-gray-600 font-light leading-relaxed mb-4 flex-grow">
                    {attraction.description}
                  </p>
                  <button className="text-primary-600 hover:text-primary-700 font-semibold text-sm uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More
                    <span>→</span>
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Tour Guide CTA */}
        <AnimatedSection delay={0.6}>
          <div className="mt-16 grid md:grid-cols-2 gap-8">
            {/* Local Guide Info */}
            <div className="bg-primary-600 text-white p-10">
              <h3 className="text-3xl font-bold mb-4">Need a Local Guide?</h3>
              <p className="text-lg font-light mb-6 leading-relaxed">
                Our experienced local guides know every trail, temple, and hidden gem in the region.
                Book a guided tour for an authentic mountain experience.
              </p>
              <button className="px-8 py-3 bg-white text-primary-600 hover:bg-gray-100 font-semibold transition-all uppercase tracking-wider text-sm">
                Book a Guide
              </button>
            </div>

            {/* Custom Tour Info */}
            <div className="bg-gray-900 text-white p-10">
              <h3 className="text-3xl font-bold mb-4">Custom Tours Available</h3>
              <p className="text-lg font-light mb-6 leading-relaxed">
                Planning a special trip? We can arrange customized itineraries, photography tours,
                adventure packages, and group excursions tailored to your interests.
              </p>
              <button className="px-8 py-3 bg-white text-gray-900 hover:bg-gray-100 font-semibold transition-all uppercase tracking-wider text-sm">
                Customize Tour
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
