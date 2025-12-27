# Mount Aura Stay & Dine - Kanatal, Uttarakhand

A modern, elegant single-scroll website for Mount Aura Stay & Dine, a luxury hill hotel in Kanatal, Uttarakhand. Built with Next.js 15, featuring smooth animations, SEO optimization, and a beautiful nature-inspired design.

## 🌟 Features

- **Modern Design**: Elegant UI with nature-inspired color palette
- **Smooth Animations**: Framer Motion powered transitions and scroll effects
- **SEO Optimized**: Complete metadata, Open Graph, and Twitter Card support
- **Fully Responsive**: Mobile-first design that works on all devices
- **Performance**: Built with Next.js 15 App Router for optimal performance
- **Tailwind CSS v4**: Using the latest CSS-based configuration

## 🏔️ Sections

1. **Hero Section** - Full-width mountain background with call-to-action buttons
2. **About Section** - Beautiful imagery showcasing the hotel and views
3. **Rooms Section** - Three room types with hover animations
4. **Facilities** - Grid of amenities with icons
5. **Nearby Attractions** - Carousel of local tourist spots
6. **Testimonials** - Guest reviews with ratings
7. **Gallery** - Image grid with lightbox view
8. **Contact** - Contact information with embedded map
9. **Footer** - Quick links and social media
10. **Floating Elements** - WhatsApp chat and Back to Top buttons

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
cd mountaura
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript
- **Deployment Ready**: Vercel, Netlify, or any Node.js hosting

## 🎨 Color Palette

- **Primary Green**: Forest greens (#2a7a53)
- **Accent Gold**: Subtle golds (#eab308)
- **Neutrals**: Soft whites and grays
- **Text**: Dark gray (#1f2937)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Customization

### Update Contact Information

Edit `/components/Contact.tsx` and `/components/FloatingElements.tsx` to add your phone number and email.

### Change Images

Replace image URLs in component files with your own images. Currently using Unsplash placeholders.

### Modify Colors

Update the color variables in `/app/globals.css` under the `@theme` section.

### Google Maps

Add your location coordinates in `/components/Contact.tsx` iframe src.

## 📄 SEO

The website includes:

- Comprehensive meta tags
- Open Graph tags for social sharing
- Twitter Card support
- Structured data ready
- Sitemap ready structure

Update metadata in `/app/layout.tsx` with your actual information.

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm run build
```

Deploy to Vercel with one click or use Vercel CLI.

### Other Platforms

Build the production bundle:

```bash
npm run build
npm start
```

## 📝 License

This project is created for Mount Aura Stay & Dine.

## 🤝 Support

For any queries, contact: info@hotelmountaura.com

---

Made with ❤️ for Mount Aura Stay & Dine
