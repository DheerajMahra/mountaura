"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Facilities from "@/components/Facilities";
import Testimonials from "@/components/Testimonials";
import Gallery, { GalleryImage } from "@/components/Gallery";
import HowToReach from "@/components/HowToReach";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

interface HomeClientProps {
  galleryImages: GalleryImage[];
}

export default function HomeClient({ galleryImages }: HomeClientProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Rooms />
      <Facilities />
      <Gallery images={galleryImages} limit={6} />
      <Testimonials />
      <HowToReach />
      <Contact />
      <Footer />
      <FloatingElements />
    </main>
  );
}

