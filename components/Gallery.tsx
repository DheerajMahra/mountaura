"use client";

import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export const galleryImages = [
  {
    url: "/images/gallery/morning-view.jpeg",
    title: "Morning View",
    category: "Views"
  },
  {
    url: "/images/gallery/deluxe-room-view.jpeg",
    title: "Deluxe Room View",
    category: "Views"
  },
  {
    url: "/images/gallery/resturant.jpeg",
    title: "Restaurant",
    category: "Dining"
  },
  {
    url: "/images/gallery/parking.jpeg",
    title: "Resturant & Parking",
    category: "Property"
  },
  {
    url: "/images/gallery/hotel-surroundings.jpeg",
    title: "Hotel Surroundings",
    category: "Property"
  },
  {
    url: "/images/gallery/deluxe-room-view-1.jpeg",
    title: "Deluxe Room View",
    category: "Views"
  },
  {
    url: "/images/gallery/deluxe.jpeg",
    title: "Deluxe Room",
    category: "Rooms"
  },
  {
    url: "/images/gallery/room.jpeg",
    title: "Room",
    category: "Rooms"
  },
  {
    url: "/images/gallery/bathroom.jpeg",
    title: "Bathroom",
    category: "Rooms"
  },
  {
    url: "/images/gallery/balcony_1.jpeg",
    title: "Balcony View",
    category: "Views"
  },
  {
    url: "/images/gallery/food.jpeg",
    title: "Delicious Food",
    category: "Dining"
  },
  {
    url: "/images/gallery/hotel-view.jpeg",
    title: "Hotel View",
    category: "Property"
  },
  {
    url: "/images/gallery/hero_1.jpeg",
    title: "Hotel View",
    category: "Views"
  }
];

interface GalleryProps {
  showViewMore?: boolean;
  limit?: number;
}

export default function Gallery({ showViewMore = true, limit }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const displayImages = limit ? galleryImages.slice(0, limit) : galleryImages;

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % displayImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + displayImages.length) % displayImages.length);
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Moments at Mount Aura
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              Explore the beauty and experiences that await you at our mountain retreat
            </p>
          </div>
        </AnimatedSection>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {displayImages.map((image, index) => (
            <AnimatedSection key={index} delay={index * 0.05}>
              <div
                className="relative h-72 overflow-hidden cursor-pointer group"
                onClick={() => setSelectedImage(index)}
              >
                <Image
                  src={image.url}
                  alt={image.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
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

        {/* View More Button */}
        {showViewMore && (
          <AnimatedSection delay={0.3}>
            <div className="text-center mt-12">
              <Link
                href="/gallery"
                className="inline-block px-10 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-all uppercase tracking-wider text-sm"
              >
                View More
              </Link>
            </div>
          </AnimatedSection>
        )}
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
            <div className="relative w-full" style={{ maxHeight: "85vh", aspectRatio: "16/10" }}>
              <Image
                src={displayImages[selectedImage].url}
                alt={displayImages[selectedImage].title}
                fill
                sizes="(max-width: 1536px) 100vw, 1536px"
                className="object-contain"
                quality={95}
              />
            </div>

            {/* Image Info */}
            <div className="text-center mt-6">
              <p className="text-primary-400 text-sm uppercase tracking-wider mb-2">
                {displayImages[selectedImage].category}
              </p>
              <h3 className="text-white text-2xl font-bold mb-4">
                {displayImages[selectedImage].title}
              </h3>
              <p className="text-gray-400 text-sm">
                {selectedImage + 1} / {displayImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
