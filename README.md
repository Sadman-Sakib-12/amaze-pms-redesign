# Amaze PMS Redesign

Premium redesigned website for **Amaze Property Management Solutions Pvt Ltd**.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis smooth scroll**.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Framework |
| TypeScript | Type Safety |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Lenis | Smooth Scroll |
| react-intersection-observer | Scroll triggers |
| yet-another-react-lightbox | Gallery lightbox |
| react-masonry-css | Masonry layout |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

```bash
npx vercel
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — Hero, Services, About, Stats, Testimonials, FAQ, CTA |
| `/about` | Company story, mission/vision/values, segments |
| `/services` | All 10 services with detailed features |
| `/our-strength` | Key differentiators |
| `/our-clients` | Client portfolio grid |
| `/recruitments` | Recruitment strategy, training, audits |
| `/gallery` | Masonry photo gallery with lightbox + category filter |
| `/careers` | Open positions |
| `/contact` | Contact form, info cards, Google Maps |

---

## Features

- ✅ Premium animated Hero section (Framer Motion)
- ✅ Smooth scroll (Lenis)
- ✅ Custom cursor follower
- ✅ Responsive Navbar with mobile drawer
- ✅ Scroll-aware glassmorphism navbar
- ✅ Animated number counters (Stats)
- ✅ Auto-scrolling client carousel
- ✅ Testimonial slider
- ✅ Accordion FAQ
- ✅ Masonry gallery with category filter + lightbox
- ✅ Contact form with service selector
- ✅ Google Maps embed
- ✅ Cookie consent banner
- ✅ Scroll to top button
- ✅ 404 custom page
- ✅ Loading skeleton
- ✅ SEO metadata, sitemap.xml, robots.txt
- ✅ Glassmorphism cards
- ✅ Micro-interactions on hover

---

## Project Structure

```
src/
├── app/                   # Next.js App Router pages
│   ├── about/
│   ├── careers/
│   ├── contact/
│   ├── gallery/
│   ├── our-clients/
│   ├── our-strength/
│   ├── recruitments/
│   ├── services/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── home/              # Homepage sections
│   ├── layout/            # Navbar, Footer, ScrollToTop
│   ├── contact/           # MapSection
│   ├── ui/                # Reusable UI components
│   └── SmoothScrollProvider.tsx
├── hooks/                 # Custom React hooks
└── lib/                   # Data, utilities, animation variants
```

---

## Customization Notes

- **Contact form**: Currently shows a success simulation. To connect a real backend, update `handleSubmit` in `src/app/contact/page.tsx` with your API endpoint or replace with Formspree: `useForm("your-formspree-id")`.
- **Client logos**: Replace placeholder cards in `src/app/our-clients/page.tsx` with actual logo images.
- **Gallery images**: Replace Unsplash URLs in `src/app/gallery/page.tsx` with real project photos.
- **Phone/Email**: Already set to actual Amaze PMS contact info.
