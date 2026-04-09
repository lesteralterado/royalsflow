# Royalsflow Landing Page - Next.js Version

This is a Next.js 14 version of the Royalsflow landing page with Spline 3D graphics integration.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
royalsflow-landing/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx        # Main page
├── components/
│   ├── Hero.tsx        # Hero with Spline
│   ├── Navbar.tsx      # Navigation
│   ├── Sections.tsx    # All other sections
│   └── SplineScene.tsx # Spline wrapper
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Customization

### Replace Spline Scene

Edit `app/page.tsx` and replace the `SPLINE_SCENE` URL with your own Spline export:

```typescript
const SPLINE_SCENE = 'your-spline-scene-url'
```

Get free scenes at: https://my.spline.design/

### Colors

Edit `tailwind.config.ts` to customize colors:

```typescript
colors: {
  navy: {
    900: '#0a0a1a', // Your custom navy
    // ...
  },
  // ...
}
```

## Features

- ✅ Spline 3D graphics in Hero section
- ✅ All 9 copywriting sections
- ✅ ROI Calculator with live updates
- ✅ Mobile responsive
- ✅ Smooth animations
- ✅ Video placeholders ready for production
- ✅ FAQ accordion
- ✅ Social proof section
