# Rico Marbles

Single-page React website for a hardware and building materials store in Srinagar, J&K, India.

## What We Built

The site presents a premium storefront experience for marble, tiles, adhesive tapes, grouts, waterproofing materials, and wall finishes. It is structured as a one-page scrolling marketing and inquiry experience with:

- sticky glassmorphic navigation
- cinematic hero section
- bento-style product showcase
- trust/why-us section with animated counters
- masonry gallery with lightbox
- embedded location map and store info
- WhatsApp-powered inquiry form
- compact footer with quick links and social icons

## Tech Stack

- React 18
- Vite
- Tailwind CSS v3
- Framer Motion
- Lucide React
- React Router v6

## How It Works

The app is built as a static site that can be deployed to Vercel or any static host. The core app shell lives in `src/App.jsx`, and the business details are centralized in `src/data/site.js`.

Key sections live in `src/components/` and are split by responsibility:

- `Navbar.jsx`
- `Hero.jsx`
- `Products.jsx`
- `WhyUs.jsx`
- `Gallery.jsx`
- `Location.jsx`
- `Contact.jsx`
- `Footer.jsx`

Product and gallery image data live in `src/data/products.js`, which makes it easy to swap placeholder imagery for real project photos later.

## Local Development

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment

The project is ready for static deployment. The Vite build output is `dist/`, which can be deployed directly to Vercel.

## Customization

Update these values in `src/data/site.js`:

- store name
- tagline
- phone
- WhatsApp number
- email
- physical address
- Google Maps embed URL

Replace the placeholder Unsplash image URLs in `src/data/products.js` and `src/components/Gallery.jsx` with real storefront and project photography when available.
