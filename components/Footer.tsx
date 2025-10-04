"use client";

import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Rooms", id: "rooms" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <footer className="bg-gray-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          {/* Social Icons */}
          <div className="flex justify-center gap-4 mb-8">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-gray-700 hover:border-primary-600 flex items-center justify-center transition-all hover:bg-primary-600"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-gray-700 hover:border-primary-600 flex items-center justify-center transition-all hover:bg-primary-600"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-gray-700 hover:border-primary-600 flex items-center justify-center transition-all hover:bg-primary-600"
            >
              <Twitter size={20} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-gray-700 hover:border-primary-600 flex items-center justify-center transition-all hover:bg-primary-600"
            >
              <Youtube size={20} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-400 text-sm">
          <p>Copyright All Rights Reserved - MountAura by {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
