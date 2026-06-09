# Bighi Brothers - Design & Technical Journal

A record of every major decision made while building this website.
Share this with new team members so they understand the why behind every choice.

---

## Brand Foundation

### Brand Identity
- Brand: Bighi Brothers
- Tagline: "Not skincare. A daily ritual."
- Sanskrit anchor: Skin that is treated within will glow outward.
- Philosophy: RUPAM (outer form), GUNAM (inner quality), VAYASTYA (the essence)
- Position: Premium handmade natural skincare, not mass-market

### Design Philosophy
- "Modern Vedic Minimalism" - ancient wisdom meets modern precision
- Editorial/portfolio-level feel, not a template ecommerce site
- Immersive storytelling on homepage, functional clarity on shop/product pages
- "The Sacred Threshold" - the moment where ancient meets modern

---

## Design System Decisions

### Why "Modern Vedic Minimalism"?
We wanted the site to feel like a sanctuary, not a store. The design rejects boxy ecommerce conventions in favor of:
- Intentional asymmetry (organic flow like nature)
- Atmospheric immersion (soft minimalism over information density)
- Ritualistic interface (every interaction feels deliberate)

### Color Palette
Decision: Warm alabaster (#fdf9f6) background with high-chroma indigo (#5150b2) primary.
Why: Earth tones convey natural/organic. The indigo adds royal heritage + modern precision.
Key rule: No 100% black (#000000). Use #1c1b1a (on_surface) for warm, organic text.

### Surface Hierarchy
The UI is treated like layers of handmade paper:
- Base: surface (#fdf9f6) - overall canvas
- Secondary: surface-container-low (#f7f3f0) - structural blocks
- Interaction: surface-container-lowest (#ffffff) - floating cards, inputs

Key rule: NO 1px solid borders. Use color-blocking or tonal shifts instead.

### Typography
Decision: Dual-font system.
- Display/Headlines: Newsreader (serif) - editorial, heritage, emotional weight
- Body/UI: Manrope (sans-serif) - contemporary, clean, functional

Why: The dialogue between serif and sans creates a premium editorial feel. The serif carries tradition, the sans carries modernity.

Optical kerning: +2% to +4% letter-spacing on high-level headlines for airy premium feel.

### Glassmorphism
Decision: Applied to nav, buttons, product cards, floating panels.
Why: Creates depth without heavy shadows. The frosted effect adds a sanctuary feel.
Spec: backdrop-filter: blur(16-20px) with semi-transparent backgrounds and subtle inner light borders.

CSS classes available:
- .glass-nav - Frosted navigation bar
- .glass-card - Floating glass panels (quote cards)
- .glass-btn-primary - Frosted indigo CTA button
- .glass-btn-ghost - Frosted transparent secondary button
- .glass-product-card - Glass product card with hover lift

### Button Design
Decision: Frosted glass primary buttons with indigo gradient + inner glow.
Why: Solid gradient buttons feel too "ecommerce". Glass buttons feel premium.
Secondary buttons: Frosted transparent with ghost border.
WhatsApp buttons: Distinct style with left indigo border.

### The Sanskrit Watermark
Decision: Large-scale Devanagari text at 3-4% opacity as a background texture.
Why: It is a watermark of authenticity. Not meant to be read, but felt.
Enhancement: Slow drift animation (25s cycle) + secondary echo layer + ambient glow orbs.

### Animation Philosophy
Decision: All animations are slow, subtle, deliberate.
- 300ms ease-out for transitions
- 25s drift cycle for watermark
- 12s ambient glow pulse
Key rule: No harsh, fast transitions. Everything uses ease-out or slow-in.

---

## Technical Architecture Decisions

### Why Next.js App Router?
- Server-side rendering for SEO
- File-based routing is clean and scalable
- Built-in image optimization (next/image)
- API routes for backend logic without a separate server

### Why Tailwind CSS v4?
- Design tokens in CSS (not JS config) - more portable
- Utility-first = faster development
- No unused CSS in production
- The @theme inline directive maps our design system directly to Tailwind classes

### Why Zustand for Cart?
- Lightweight (1KB vs Redux 10KB)
- No boilerplate (no providers, reducers, actions)
- Built-in persist middleware for localStorage
- Works seamlessly with React Server Components

### Why Hardcoded Products?
For v1, products live in src/lib/products.ts. Chosen over Google Sheets because:
- Zero API latency
- No external dependencies
- Works offline during development
- Easy to version control
- Migration path to Google Sheets documented in TECHNICAL.md

### WhatsApp-First Commerce
Decision: Every product has an "Order on WhatsApp" button with prefilled message.
Why: The target audience (India) prefers WhatsApp for commerce. Personal, fast, no full checkout needed for v1.
Phone number: 919523180794 (hardcoded in 3 places, documented in TECHNICAL.md)

### Hydration Fix
Issue: Zustand persist middleware causes SSR/client mismatch because localStorage only exists on client.
Solution: Added mounted state to Navbar. Cart badge only renders after client hydration.

### Image Strategy
Decision: Unsplash placeholder URLs for development.
Why: Quick to prototype. Swappable to local .webp files or CDN for production.
Config: next.config.ts has images.remotePatterns for allowed domains.

---

## Page Architecture Decisions

### Homepage: Immersive Storytelling
8 sections in deliberate order:
1. Hero - full-viewport emotional hook
2. Philosophy - brand positioning (RUPAM/GUNAM/VAYASTYA)
3. Ingredients - ingredient showcase cards
4. Ritual - 3-step process (Cleanse/Treat/Moisturize)
5. Featured Product - hero product spotlight
6. Collection Grid - all products
7. Trust Strip - social proof
8. Final CTA - conversion

Why this order: It follows a narrative arc. Hook > Philosophy > Ingredients > Process > Hero Product > Full Catalog > Trust > Convert.

### Shop Page: Functional Clarity
- Category filter bar (auto-generated from product categories)
- Clean 4-column grid
- No clutter, fast loading
Why: Users on the shop page are ready to buy. Do not distract them.

### Product Page: Split Layout
- Left: Sticky image (stays visible while scrolling)
- Right: Content blocks (name, tagline, price, benefits, ingredients, ritual)
Why: The editorial split layout lets users explore without losing context.

### About Page: Text-Heavy
- Well-spaced paragraphs
- Philosophy pillars with asymmetric image placement
- Sanskrit quote as a section anchor
Why: This is where the brand story lives. Should feel like reading a thoughtful essay.

### Checkout: Minimal
- Form: name, phone, address
- Order summary sidebar
- UPI + COD payment options
- WhatsApp fallback
Why: Reduce friction. Every extra field is a reason to abandon.

---

## Component Design Decisions

### Navbar
- Glassmorphism (backdrop-blur + semi-transparent)
- Transparent over hero, solidifies on scroll
- Subtle indigo accent border at bottom
- Mobile: hamburger with full-screen overlay

### ProductCard
- Image on surface-container-low background (nested feeling)
- Two CTAs: Add to Cart + WhatsApp
- Hover: subtle scale on image + color shift on name

### CartDrawer
- Slides from right (conventional pattern)
- Glass panel with product list, quantity controls, subtotal
- Two CTAs: Checkout + WhatsApp fallback

### Button Variants
- Primary (glass-btn-primary): Frosted indigo gradient with glow
- Secondary (glass-btn-ghost): Frosted transparent with ghost border
- WhatsApp: Distinct with left indigo border

---

## Responsive Design Decisions

### Mobile-First Approach
All layouts are built mobile-first, then expanded with md: and lg: breakpoints.
Key adjustments:
- Stack all grid layouts to single column
- Larger tap targets (min 44px)
- Hamburger navigation
- Reduced font sizes

### Breakpoints
- Mobile: < 768px (1 column, 24px padding)
- Tablet: 768px - 1024px (2 columns, 48px padding)
- Desktop: > 1024px (4 columns, 80px padding)

### Section Spacing
- Section spacing: 96-128px (py-24 to py-32)
- Inner spacing: 24px / 32px / 48px
Why: Generous whitespace is critical for luxury feel.

---

## Performance Decisions

### Image Optimization
- Using next/image for automatic optimization
- Lazy loading below the fold
- Priority loading for hero image

### Static Generation
- Most pages are statically generated (SSG)
- Only /product/[id] and /api/products are dynamic
- 60-second revalidation cache on API routes

### Bundle Size
- Zustand is 1KB (vs Redux 10KB)
- No heavy animation libraries
- Google Fonts loaded via next/font (automatic optimization)

---

## Future Roadmap

### Phase 2
- Real product images (replace Unsplash placeholders)
- Google Sheets integration for products
- Order logging to Google Sheets
- Email notifications

### Phase 3
- Full payment integration (Razorpay/Stripe)
- User accounts
- Order tracking
- Inventory management

### Phase 4
- Blog/Journal content (currently placeholder)
- SEO optimization (meta tags, structured data)
- Analytics integration
- Performance monitoring

---

## Lessons Learned

1. Start with the design system. Having tokens defined before building components saves hours of refactoring.
2. WhatsApp commerce works. For Indian D2C brands, it is often the primary sales channel.
3. Hardcoded data is fine for v1. Do not over-engineer the data layer before validating the design.
4. Glassmorphism is subtle. Overdoing it creates visual noise. Apply it to 2-3 element types max.
5. Animations should be felt, not seen. If you notice the animation, it is too fast.

---

## Quick Reference

- Dev server: npm run dev (localhost:3000)
- Build: npm run build
- WhatsApp number: 919523180794
- Primary color: #5150b2
- Font stack: Newsreader (display) + Manrope (body)
- State management: Zustand with localStorage persistence
- Data source: Hardcoded in src/lib/products.ts
