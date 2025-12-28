"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    
    // If not on home page, navigate to home first
    if (pathname !== '/') {
      router.push(`/#${id}`);
      // Wait for navigation then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      // Already on home page, just scroll
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navItems = [
    { label: "Home", id: "hero", type: "scroll" },
    { label: "Rooms", id: "rooms", type: "scroll" },
    { label: "Gallery", href: "/gallery", type: "link" },
    { label: "Attractions", href: "/attractions", type: "link" },
    { label: "Policies", href: "/policies", type: "link" },
    { label: "How to Reach", id: "how-to-reach", type: "scroll" },
    { label: "Contact", id: "contact", type: "scroll" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        pathname === '/' 
          ? (isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent")
          : "bg-white/95 backdrop-blur-md shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link
            href="/"
            className={`text-xl md:text-2xl font-bold transition-colors tracking-tight ${
              pathname === '/'
                ? (isScrolled ? "text-gray-900" : "text-white")
                : "text-gray-900"
            }`}
          >
            Mount Aura Stay & Dine
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map(item => (
              item.type === "link" ? (
                <Link
                  key={item.label}
                  href={item.href!}
                  className={`font-medium transition-colors text-xs uppercase tracking-wider hover:text-primary-600 ${
                    pathname === '/'
                      ? (isScrolled ? "text-gray-700" : "text-white/90")
                      : "text-gray-700"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id!)}
                  className={`font-medium transition-colors text-xs uppercase tracking-wider hover:text-primary-600 ${
                    pathname === '/'
                      ? (isScrolled ? "text-gray-700" : "text-white/90")
                      : "text-gray-700"
                  }`}
                >
                  {item.label}
                </button>
              )
            ))}
            <button
              onClick={() => scrollToSection("contact")}
              className={`px-6 py-2.5 font-semibold transition-all text-xs uppercase tracking-wider ${
                pathname === '/'
                  ? (isScrolled
                    ? "bg-primary-600 text-white hover:bg-primary-700"
                    : "bg-white text-gray-900 hover:bg-gray-100")
                  : "bg-primary-600 text-white hover:bg-primary-700"
              }`}
            >
              Book Now
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 ${
              pathname === '/'
                ? (isScrolled ? "text-gray-700" : "text-white")
                : "text-gray-700"
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-1 bg-white rounded-lg mt-2 shadow-xl">
            {navItems.map(item => (
              item.type === "link" ? (
                <Link
                  key={item.label}
                  href={item.href!}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-5 py-2.5 text-gray-700 hover:bg-gray-100 transition-colors uppercase tracking-wider text-xs"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id!)}
                  className="block w-full text-left px-5 py-2.5 text-gray-700 hover:bg-gray-100 transition-colors uppercase tracking-wider text-xs"
                >
                  {item.label}
                </button>
              )
            ))}
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full px-5 py-2.5 bg-primary-600 text-white hover:bg-primary-700 transition-colors uppercase tracking-wider text-xs"
            >
              Book Now
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
