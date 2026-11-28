# YUNA Việt Nam - Landing Page

Modern, professional B2B/B2C landing page for YUNA VIỆT NAM (Chinese sourcing and supply services).

## 🎨 Design System

- **Framework**: Next.js 16 (App Router) + React 19 + Tailwind CSS 4
- **Icons**: Lucide React
- **Fonts**: Inter & Plus Jakarta Sans (Vietnamese support)
- **Color Palette**:
  - Primary Orange: `#E67E22` / `#D97706`
  - Secondary Olive Green: `#3F4E2C` / `#1E293B`
  - Background: `#FFFFFF`, `#F8FAFC`, `#F5F2EB`

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### Build for Production

```bash
npm run build
npm start
```

## 📋 Page Structure

1. **Header** - Sticky navigation with language switcher (VI/中文/EN)
2. **Hero Section** - Main headline with image carousel (auto-play every 5s)
3. **Why Choose Yuna** - 6 feature cards (services overview)
4. **Industries** - 8 product categories with hover effects
5. **Process** - 6-step workflow with numbered badges
6. **Partners** - Client logos showcase (EZVIZ, BAOVIET, ep VINA, Hatuba)
7. **Contact** - CTA section with Zalo & hotline buttons
8. **Footer** - Company info, sitemap, contact details

## 🎯 Key Features

- ✅ Fully responsive (Mobile, Tablet, Desktop)
- ✅ Smooth scroll navigation
- ✅ Image carousel with auto-play & manual controls
- ✅ Hover effects and smooth transitions
- ✅ SEO optimized with Vietnamese language support
- ✅ Clean, corporate B2B design
- ✅ Conversion-optimized CTAs
- ✅ Accessible with ARIA labels

## 📞 Contact Information

- **Hotline**: 0981 551 439
- **Zalo**: https://zalo.me/0981551439
- **Email**: yunavietnam.info@gmail.com
- **Address**: Số 2 CK1-7 KĐT Vạn Phúc, Phường Vạn Phúc, Quận Hà Đông, Hà Nội

## 📁 Project Structure

```
yuna/
├── app/
│   ├── layout.tsx         # Root layout with fonts & metadata
│   ├── page.tsx           # Main landing page
│   └── globals.css        # Global styles with Tailwind
├── components/
│   ├── Header.tsx         # Sticky header with navigation & language switcher
│   ├── HeroSection.tsx    # Hero with auto-play carousel
│   ├── WhyChooseSection.tsx  # 6 service features
│   ├── IndustriesSection.tsx  # 8 product categories
│   ├── ProcessSection.tsx     # 6-step workflow
│   ├── PartnersSection.tsx    # Partner logos
│   ├── ContactSection.tsx     # Contact CTA
│   └── Footer.tsx             # Footer with sitemap
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🛠️ Tech Stack

- **Next.js 16.4.6** - React framework with App Router
- **React 19.3.0** - UI library
- **Tailwind CSS 4.3.3** - Utility-first CSS framework
- **TypeScript 5** - Type safety
- **Lucide React 0.446.0** - Modern icon library

## 📝 Implementation Notes

### Design Highlights
- **Color Scheme**: Warm orange (#E67E22) for CTAs and accents, olive green (#3F4E2C) for headers
- **Typography**: Inter and Plus Jakarta Sans with Vietnamese character support
- **Layout**: Clean B2B corporate style with generous white space
- **Interactions**: Smooth hover effects, transitions, and scroll behavior

### Component Features
- **Header**: Sticky positioning, mobile hamburger menu, language switcher
- **Hero Carousel**: 5-second auto-play, manual navigation, pagination dots
- **Service Cards**: Icon-based with gradient backgrounds and hover lift effects
- **Industry Cards**: 8 categories including a "custom request" card with gradient
- **Process Steps**: Numbered badges with shadow effects
- **Contact Section**: Direct links to Zalo and phone with notification about form coming soon

### Responsive Design
- Mobile: Single column layout, stacked elements
- Tablet: 2-column grids for most sections
- Desktop: 3-4 column grids, full hero layout

---

© 2026 YUNA Việt Nam. All rights reserved.
