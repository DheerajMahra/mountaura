"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

export default function GalleryPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    window.scrollTo(0, 0);
  }, []);

  if (!mounted) return null;

  return (
    <main className="overflow-x-hidden">
      <Header />
      <div className="pt-20">
        <Gallery showViewMore={false} />
      </div>
      <Footer />
      <FloatingElements />
    </main>
  );
}

