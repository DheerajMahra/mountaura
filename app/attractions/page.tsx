"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Attractions from "@/components/Attractions";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

export default function AttractionsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="overflow-x-hidden">
      <Header />
      <div className="pt-20">
        <Attractions />
      </div>
      <Footer />
      <FloatingElements />
    </main>
  );
}

