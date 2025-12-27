import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mount Aura Stay & Dine – Kanatal, Uttarakhand | Luxury Hill Hotel",
  description:
    "Nestled in the serene hills of Kanatal, Mount Aura Stay & Dine offers a perfect blend of comfort, scenic beauty, and warm hospitality. Experience breathtaking mountain views, cozy rooms, and authentic Pahadi cuisine.",
  keywords:
    "MountAura, Kanatal hotel, Uttarakhand resort, hill station hotel, mountain resort, Kanatal accommodation, luxury hotel Kanatal, Tehri Lake, Surkanda Devi Temple",
  authors: [{ name: "Mount Aura Stay & Dine" }],
  openGraph: {
    title: "Mount Aura Stay & Dine – Your Home Amidst the Hills",
    description:
      "Experience serenity at Mount Aura Stay & Dine in Kanatal, Uttarakhand. Stunning valley views, cozy rooms, and warm hospitality await you.",
    url: "https://mountaurakanatal.com",
    siteName: "Mount Aura Stay & Dine",
    images: [
      {
        url: "/images/gallery/hotel-surroundings.jpeg",
        width: 1200,
        height: 630,
        alt: "Mount Aura Stay & Dine - Hotel Surroundings"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Mount Aura Stay & Dine – Kanatal, Uttarakhand",
    description:
      "Your home amidst the hills. Experience comfort, scenic beauty, and warm hospitality.",
    images: ["/images/gallery/hotel-surroundings.jpeg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  verification: {
    google: "your-google-verification-code"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2a7a53" />
      </head>
      <body>{children}</body>
    </html>
  );
}
