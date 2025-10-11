"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Facilities from "@/components/Facilities";
import Attractions from "@/components/Attractions";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Policies from "@/components/Policies";
import HowToReach from "@/components/HowToReach";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

export default function Home() {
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
      <Gallery />
      <Attractions />
      <Policies />
      <Testimonials />
      <HowToReach />
      <Contact />
      <Footer />
      <FloatingElements />
    </main>
  );
}
