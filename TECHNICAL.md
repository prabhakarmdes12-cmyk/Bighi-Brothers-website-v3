# Bighi Brothers - Technical Reference

## 1. How to Update Product Images

### Option A: Local Images (Recommended)
1. Create folder: public/products/
2. Add .webp images: marigold-mountain-soap.webp, rose-clay-soap.webp, etc.
3. In src/lib/products.ts, update each image field to: "/products/filename.webp"

### Option B: CDN / External URLs
1. Add domain to next.config.ts images.remotePatterns
2. Update image field in src/lib/products.ts to full URL
3. Restart dev server

### Image Specs
- Format: .webp (best), .jpg (fallback)
- Size: 800x800px or 1200x1200px (square)
- Cards use 1:1 ratio, hero uses 4:5

---

## 2. How to Update Product Pricing

### Single Price Change
1. Open src/lib/products.ts
2. Find the product by id or name
3. Change the price field (number in INR)
4. Change reflects everywhere: shop, product page, cart, checkout, WhatsApp

### Price Display Locations
Prices show with the rupee symbol automatically. To change currency symbol, update these files:
- src/components/ProductCard.tsx
- src/app/product/[id]/page.tsx
- src/components/CartDrawer.tsx
- src/app/checkout/page.tsx

### Price Fields in products.ts
Each product has: id, name, category, price (number), description, tagline, benefits (array), ingredients, ritual, image, isFeatured

---

## 3. How to Add a New Product

1. Open src/lib/products.ts
2. Add new entry to products array with all required fields
3. New categories auto-appear in Shop filter
4. Set isFeatured: true to feature on homepage (only one at a time)

---

## 4. How to Change WhatsApp Number

Update in 3 files:
1. src/lib/whatsapp.ts - WHATSAPP_NUMBER constant
2. src/app/checkout/page.tsx - handleWhatsAppOrder function
3. src/app/contact/page.tsx - whatsappLink variable

Format: country code + number (no + sign)
India: 91XXXXXXXXXX
USA: 1XXXXXXXXXX

---

## 5. Google Sheets - Products

### Sheet Setup
Create Google Sheet with columns: id, name, category, price, description, tagline, benefits, ingredients, ritual, image, isFeatured
Benefits separated by | (pipe): "Benefit 1|Benefit 2|Benefit 3"

### API Key
1. Google Cloud Console > Create project
2. Enable Google Sheets API
3. Create API key (restrict to Sheets API)

### Update API Route
Replace src/app/api/products/route.ts to fetch from Sheets using your Sheet ID and API key.

### Security
Use .env.local for API keys: GOOGLE_API_KEY=your-key
Never commit keys to git.

---

## 6. Order Management via Google Sheets

### Setup
1. Create separate Orders Google Sheet
2. Columns: Timestamp, Order ID, Customer Name, Phone, Address, Products, Total, Status, Payment Method

### Google Apps Script
1. In Orders sheet: Extensions > Apps Script
2. Create doPost function that appends order data to sheet
3. Deploy as web app (Anyone can access)
4. Copy deployment URL

### Integration
1. Add NEXT_PUBLIC_ORDERS_SHEET_URL to .env.local
2. Update checkout page handleWhatsAppOrder to POST data to your sheet URL
3. Orders auto-log when customer clicks Place Order

---

## 7. Design Tokens

All in src/app/globals.css under @theme inline:
- --color-primary: #5150b2 (brand indigo)
- --color-surface: #fdf9f6 (main bg)
- --color-on-surface: #1c1b1a (text)
- --font-headline: Newsreader (serif display)
- --font-body: Manrope (sans body)

CSS classes:
- .glass-nav: Frosted nav bar
- .glass-card: Floating glass panels
- .glass-btn-primary: Frosted indigo button
- .glass-btn-ghost: Frosted transparent button
- .glass-product-card: Glass card with hover lift
- .watermark-drift: Slow drift animation for Sanskrit text
- .ambient-glow: Floating glow orb

---

## 8. Adding a New Page

1. Create src/app/your-page/page.tsx
2. Import Container from components
3. Navbar and Footer are automatic via layout.tsx
4. Add nav link in Navbar.tsx if needed

---

## 9. Deployment

Vercel: Push to GitHub, import in Vercel, add env vars, deploy
Other: npm run build then npm start

---

## 10. File Structure

src/app/ - Pages and API routes
src/components/ - All UI components
src/lib/ - Types, data, utilities, store
next.config.ts - Image domain config
globals.css - Design system tokens

---

## Commands
npm run dev     Dev server
npm run build   Production build
npm start       Production server
npm run lint    Lint check
