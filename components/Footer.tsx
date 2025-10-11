"use client";

import { Facebook, Instagram, Youtube, Twitter, Phone, Mail, MapPin } from "lucide-react";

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
    { label: "How to Reach", id: "how-to-reach" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <footer className="bg-gray-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary-400">MountAura Stay & Dine</h3>
            <p className="text-gray-400 font-light leading-relaxed mb-6">
              Experience the serenity of the Himalayas at MountAura. Your perfect mountain retreat
              awaits in the heart of Kanatal, Uttarakhand.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              <button
                className="w-10 h-10 border border-gray-700 hover:border-primary-600 flex items-center justify-center transition-all hover:bg-primary-600 cursor-pointer"
              >
                <Facebook size={18} />
              </button>
              <button
                className="w-10 h-10 border border-gray-700 hover:border-primary-600 flex items-center justify-center transition-all hover:bg-primary-600 cursor-pointer"
              >
                <Instagram size={18} />
              </button>
              <button
                className="w-10 h-10 border border-gray-700 hover:border-primary-600 flex items-center justify-center transition-all hover:bg-primary-600 cursor-pointer"
              >
                <Twitter size={18} />
              </button>
              <button
                className="w-10 h-10 border border-gray-700 hover:border-primary-600 flex items-center justify-center transition-all hover:bg-primary-600 cursor-pointer"
              >
                <Youtube size={18} />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-primary-400 transition-colors font-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-primary-400 mt-1 flex-shrink-0" size={20} />
                <div className="text-gray-400 font-light text-sm">
                  <p>MountAura Stay & Dine</p>
                  <p>Near Main Road, Kanatal</p>
                  <p>Uttarakhand – 249145</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-primary-400 flex-shrink-0" size={20} />
                <a
                  href="tel:+917011070889"
                  className="text-gray-400 hover:text-primary-400 transition-colors font-light text-sm"
                >
                  +91-70110 70889
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-primary-400 flex-shrink-0" size={20} />
                <a
                  href="mailto:info@mountaurakanatal.com"
                  className="text-gray-400 hover:text-primary-400 transition-colors font-light text-sm break-all"
                >
                  info@mountaurakanatal.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="text-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} MountAura Stay & Dine. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
