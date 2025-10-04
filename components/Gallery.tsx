"use client";

import AnimatedSection from "./AnimatedSection";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    title: "Mountain Sunrise",
    category: "Views"
  },
  {
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
    title: "Valley View",
    category: "Views"
  },
  {
    url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    title: "Deluxe Room",
    category: "Rooms"
  },
  {
    url: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&q=80",
    title: "Bonfire Evening",
    category: "Activities"
  },
  {
    url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=1200&q=80",
    title: "Local Cuisine",
    category: "Dining"
  },
  {
    url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
    title: "Family Room",
    category: "Rooms"
  },
  {
    url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80",
    title: "Hotel Exterior",
    category: "Property"
  },
  {
    url: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=1200&q=80",
    title: "Sunset View",
    category: "Views"
  },
  {
    url: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&q=80",
    title: "Mountain Trail",
    category: "Activities"
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "Escape") setSelectedImage(null);
  };

  return (
    <section id="gallery" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-primary-600 uppercase tracking-widest text-sm font-semibold mb-4">
              Our Gallery
            </p>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
              Moments at MountAura
            </h2>
            <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
              Explore the beauty and experiences that await you at our mountain retreat
            </p>
          </div>
        </AnimatedSection>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <AnimatedSection key={index} delay={index * 0.05}>
              <div
                className="relative h-72 overflow-hidden cursor-pointer group"
                onClick={() => setSelectedImage(index)}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${image.url}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Overlay Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-light mb-1">{image.category}</p>
                  <h3 className="text-lg font-bold">{image.title}</h3>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Carousel Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={() => setSelectedImage(null)}
          onKeyDown={handleKeyPress}
          tabIndex={0}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors z-10 bg-white/10 p-3 rounded-full backdrop-blur"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>

          {/* Previous Button */}
          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-white/10 hover:bg-white/20 p-4 rounded-full backdrop-blur"
            onClick={e => {
              e.stopPropagation();
              prevImage();
            }}
          >
            <ChevronLeft size={40} strokeWidth={2} />
          </button>

          {/* Next Button */}
          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-white/10 hover:bg-white/20 p-4 rounded-full backdrop-blur"
            onClick={e => {
              e.stopPropagation();
              nextImage();
            }}
          >
            <ChevronRight size={40} strokeWidth={2} />
          </button>

          {/* Image Container */}
          <div className="max-w-6xl w-full px-4" onClick={e => e.stopPropagation()}>
            <img
              src={galleryImages[selectedImage].url}
              alt={galleryImages[selectedImage].title}
              className="w-full h-auto max-h-[85vh] object-contain"
            />

            {/* Image Info */}
            <div className="text-center mt-6">
              <p className="text-primary-400 text-sm uppercase tracking-wider mb-2">
                {galleryImages[selectedImage].category}
              </p>
              <h3 className="text-white text-2xl font-bold mb-4">
                {galleryImages[selectedImage].title}
              </h3>
              <p className="text-gray-400 text-sm">
                {selectedImage + 1} / {galleryImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
