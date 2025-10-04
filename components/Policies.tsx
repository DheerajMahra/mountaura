"use client";

import AnimatedSection from "./AnimatedSection";
import { FileText, User, Shield } from "lucide-react";

export default function Policies() {
  return (
    <section id="policies" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-primary-600 uppercase tracking-widest text-sm font-semibold mb-4">
              Important Information
            </p>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
              Policies
            </h2>
            <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
              Please read our policies carefully before booking your stay
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Booking & Cancellation */}
          <AnimatedSection delay={0.1}>
            <div className="bg-white p-8 h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <FileText className="text-primary-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Booking & Cancellation Policy
              </h3>
              <ul className="space-y-4 text-gray-600 font-light">
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>Advance payment required to confirm booking.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>Free cancellation up to 7 days before arrival.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>50% charge for cancellations made 3–6 days before arrival.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>No refund for cancellations within 48 hours of check-in.</span>
                </li>
              </ul>
            </div>
          </AnimatedSection>

          {/* Child Policy */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white p-8 h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <User className="text-primary-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Child Policy</h3>
              <ul className="space-y-4 text-gray-600 font-light">
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>Children below 5 years: Complimentary stay.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>Children aged 5–12 years: Extra bed charged if required.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>12 years & above: Considered as adults.</span>
                </li>
              </ul>
            </div>
          </AnimatedSection>

          {/* Other Policies */}
          <AnimatedSection delay={0.3}>
            <div className="bg-white p-8 h-full">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Shield className="text-primary-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Other Policies</h3>
              <ul className="space-y-4 text-gray-600 font-light">
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>Pets allowed on request.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>Bonfire available.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">•</span>
                  <span>Smoking allowed in designated outdoor areas only.</span>
                </li>
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
