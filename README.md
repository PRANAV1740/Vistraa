# Vistraa E-Commerce Storefront

A high-performance, editorial-grade e-commerce storefront for **Vistraa**, a premium women's clothing and accessories brand. Built with Next.js 16 (App Router), TypeScript, Zustand local-persistence stores, and Tailwind CSS v4.

---

## Getting Started

### Prerequisites
- Node.js v24.x (or modern LTS version)
- npm v11.x (or equivalent package manager)

### Installation & Run

1. Clone or navigate to the project directory:
   ```bash
   cd C:\Users\PRANAV\.gemini\antigravity\scratch\vistraa
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser.

4. To test a production release build:
   ```bash
   npm run build
   npm run start
   ```

---

## Product Data Model

The product data model is defined in TypeScript. 
- **Type Interfaces:** Find the structural types in [types/product.ts](file:///C:/Users/PRANAV/.gemini/antigravity/scratch/vistraa/types/product.ts).
- **Seed Products:** The developer seed dataset (11 clothes, accessories, and new-in items) is in [lib/data/products.ts](file:///C:/Users/PRANAV/.gemini/antigravity/scratch/vistraa/lib/data/products.ts).

### Key Entities
- `Product`: Defines ID, slug, display names, pricing (paise structure), primary/hover image URLs, stock levels, sizes, and swatches.
- `CartItem`: Extends `Product` metadata with the specific `size`, `color`, and `quantity` selected by the customer.

---

## Swapping Seed Data for a Headless CMS

The storefront is architected with an isolated data fetching layer inside the `lib/` directory. All components query product metadata exclusively through `lib/products.ts`, which acts as an abstract API adapter layer.

To swap static files for a backend/headless CMS (e.g. Sanity, Strapi, Contentful):

1. **Create/Update the API Client:**
   Install your CMS client (e.g., `@sanity/client` or `axios`) and configure keys in env variables.
   
2. **Rewrite `lib/products.ts` Getters:**
   Replace the static array queries in `getAllProducts`, `getProductBySlug`, and `getProductsByCategory` with query strings fetching live JSON data structure:
   
   ```ts
   // Example replacing static fetch with a CMS query (e.g., GROQ for Sanity)
   import { createClient } from '@sanity/client';
   
   const client = createClient({
     projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
     dataset: 'production',
     useCdn: true,
     apiVersion: '2026-08-05',
   });
   
   export async function getAllProducts(): Promise<Product[]> {
     return await client.fetch(`*[_type == "product"]{
       _id, name, slug, price, comparePrice, images, category, inStock
     }`);
   }
   ```
   No UI page or layout file requires edits; they will consume the fetched models transparently.

---

## Payment Gateways (Razorpay & Stripe)

Payment buttons currently execute a stub routine. To integrate live payment processors:

### 1. Razorpay Integration (Primary)
1. Add the Razorpay checkout script in `layout.tsx` (using Next.js `next/script`):
   ```tsx
   <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
   ```
2. Set up a Next.js API Router handler (`app/api/checkout/razorpay/route.ts`) to initialize orders securely on the backend:
   ```ts
   import Razorpay from 'razorpay';
   const razorpay = new Razorpay({ key_id: 'KEY_ID', key_secret: 'KEY_SECRET' });
   // create order endpoint -> return orderId
   ```
3. Trigger the Razorpay overlay on the checkout/cart button action in frontend client files. Show order receipt on status handler callback.

### 2. Stripe Integration (International Fallback)
1. Install Stripe libraries: `npm install @stripe/stripe-js @stripe/stripe-node`.
2. Configure a checkout session API route on the backend returning a redirect checkout session URL.
3. Redirect the client window directly to host checkout layout using `@stripe/stripe-js` client library load.

---

## E-Commerce TODO Stubs in Codebase

Core transactional systems are simulated to permit rapid backend deployment in the future. Locate and search for the following TODO hooks:

- **Auth System:** `// TODO: User auth — email/OTP login, social login` inside the future user account controllers.
- **Checkout & Address Validations:** `// TODO: Checkout flow — collect address, apply coupons, confirm order` in checkout screen pages.
- **Orders History:** `// TODO: Order history — fetch from backend` inside client dashboard modules.
- **Contact Forms Submit:** `// TODO: Replace with real form submission (e.g. Resend, Nodemailer, Formspree)` in [app/contact/ContactContent.tsx](file:///C:/Users/PRANAV/.gemini/antigravity/scratch/vistraa/app/contact/ContactContent.tsx).
- **Newsletter Subscription:** `// TODO: Replace stub with real API integration (e.g. Mailchimp, Loops)` in [components/newsletter/NewsletterSignup.tsx](file:///C:/Users/PRANAV/.gemini/antigravity/scratch/vistraa/components/newsletter/NewsletterSignup.tsx).
