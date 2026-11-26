# Real Estate Competitor & Tech Research Framework (Nagpur & Maharashtra)

**Target Market:** Nagpur & Maharashtra (Residential, Commercial, Land/Plots)  
**Target Tech Stack:** React, Tailwind CSS, Modern Database & Server  
**Objective:** Deconstruct top competitor platforms to benchmark SEO/GEO ranking, UI/UX architecture, authentication systems, and technical feature parity.

---

## 1. Research Dimensions for Competitor URLs

When analyzing each competitor website, we evaluate 5 core pillars:

```mermaid
flowchart TD
    A[Competitor Website Analysis] --> B[1. SEO & GEO Keywords]
    A --> C[2. UI/UX & Design System]
    A --> D[3. Auth & Role Architecture]
    A --> E[4. Tech Stack & Performance]
    A --> F[5. Core Feature Parity]

    B --> B1[Nagpur/MH Keywords, Meta, Schema, Sitemaps]
    C --> C1[Navigation, Filter Bars, Property Cards, Responsive Layout]
    D --> D1[Buyer/Tenant Login vs. Agent/Builder Portals]
    E --> E1[React/Tailwind, SSR/SSG, DB, CDN, APIs]
    F --> F1[Search Filters, WhatsApp Leads, 3D Tours, RERA Status]
```

---

## 2. SEO & GEO Keyword Focus (Nagpur & Maharashtra)
- **High-intent Local Keywords:**
  - *"Flats in Nagpur"*, *"Plots for sale in Wardha Road Nagpur"*, *"Commercial property in Dharampeth Nagpur"*, *"RERA registered projects Nagpur"*, *"2 BHK flat in Besa / Manish Nagar"*.
- **On-Page & Technical SEO Elements:**
  - Title tags, meta descriptions with local geo-coordinates / localities.
  - RealEstateListing / SingleFamilyResidence / Place Schema (JSON-LD).
  - Dynamic breadcrumbs (`Home > Maharashtra > Nagpur > [Locality] > [Property ID]`).
  - Fast Core Web Vitals (LCP < 2.5s, CLS < 0.1) for mobile ranking.

---

## 3. UI/UX Structure & Design Benchmark
- **Visual Design System:** Modern, high-trust palette (Deep navy `#0F172A`, emerald accent `#10B981`, neutral slate `#F8FAFC`).
- **Hero Section:** High-converting geo-search bar with tabs: *Buy*, *Rent*, *Plots/Land*, *Commercial*.
- **Listing Cards:** Price, carpet area, configuration (BHK), exact locality, builder/agent verification badge, high-res gallery slider, one-tap WhatsApp CTA.
- **Interactive Map:** Leaflet / Mapbox / Google Maps integration with locality boundary overlays and amenity distances (metro, hospital, schools).

---

## 4. Multi-Role Authentication Architecture
- **Public / Buyer / Tenant:**
  - Phone OTP / Google OAuth for friction-free sign-in.
  - Saved favorites, recent searches, scheduled visits.
- **Owner / Seller Portal:**
  - 3-step property upload wizard with auto-compression for photos.
  - Inquiry tracker and lead notifications.
- **Broker / Channel Partner Dashboard:**
  - Multi-property management, client CRM, commission status.
- **Admin & Moderation Panel:**
  - Listing approval queue, spam/fraud check, RERA number verification.

---

## 5. Proposed Tech Stack (Optimized for React & Tailwind)
- **Frontend:** React (Next.js 14/15 App Router recommended for built-in SSR & dynamic SEO meta generation) + Tailwind CSS + Lucide Icons + Framer Motion.
- **Backend / API:** Next.js Server Actions / Node.js Express.
- **Database:** PostgreSQL (via Supabase or Prisma ORM) — ideal for spatial/geo queries (`PostGIS` for radius search) and relational real-estate data.
- **Media Storage:** Cloudinary or AWS S3 with image optimization CDN.
- **Communication:** Twilio / Gupshup for WhatsApp & SMS OTP lead routing.
