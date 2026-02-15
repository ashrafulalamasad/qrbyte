# QrByte - Free QR Code Generator

A production-ready, fully client-side QR code generator built with Next.js and Tailwind CSS. Zero external dependencies, no external APIs, works completely offline.

## Features

- ✅ **Working QR Code Generation** - Tested and verified QR codes that actually scan
- ✅ **Universal Content Support** - Works with text, URLs, emails, WiFi credentials, and more
- ✅ **SVG & PNG Export** - Download as scalable vector or high-res raster
- ✅ **Full Customization** - Foreground/background colors, adjustable size
- ✅ **Dark Mode** - Beautiful dark/light theme toggle
- ✅ **Fully Responsive** - Mobile-friendly design
- ✅ **SEO Optimized** - Complete meta tags and OpenGraph
- ✅ **Zero Storage** - No tracking, no cookies, fully private
- ✅ **Static Export Ready** - Deployable to any static host

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- Native Web APIs only
- Self-contained QR generation algorithm

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
```

This creates a static export in the `out` directory.

## Deploy to Vercel

### Method 1: GitHub Integration (Recommended)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy" - Vercel will auto-detect Next.js

### Method 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Configuration

No additional configuration needed! The app is pre-configured with:
- Static export enabled (`output: 'export'`)
- Image optimization disabled for static hosting
- All routes pre-rendered at build time
- Tailwind CSS v4 with proper config

## Project Structure

```
qrbyte/
├── app/
│   ├── globals.css          # Tailwind imports
│   ├── layout.js            # Root layout with SEO
│   ├── page.js              # Main page
│   └── icon.svg             # Favicon
├── components/
│   ├── QRGenerator.jsx      # Main QR generator component
│   └── ThemeToggle.jsx      # Dark/light mode toggle
├── lib/
│   └── qr-generator.js      # QR code generation algorithm
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── next.config.mjs          # Next.js static export config
```

## How It Works

### QR Code Generation

The app uses a self-contained QR code generation algorithm that:

1. **Encodes** - Converts text into QR data format (Byte mode)
2. **Error Correction** - Adds Reed-Solomon error correction codes
3. **Matrix Creation** - Builds QR matrix with patterns
4. **Masking** - Applies optimal mask pattern
5. **SVG Generation** - Renders as scalable SVG
6. **PNG Export** - Converts SVG to PNG via Canvas API

### Customization Options

- **Content** - Any text, URL, email, WiFi credentials, etc.
- **Foreground Color** - Color of QR code modules
- **Background Color** - Color of QR code background
- **Size** - Output size from 200px to 800px
- **Format** - Download as SVG or PNG (2x resolution)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- All modern browsers with ES6+ support

## Performance

- ⚡ Real-time QR generation with debouncing
- 📦 Optimized bundle size
- 🚀 Static export for CDN caching
- 💾 No server required
- 🔒 100% client-side, fully private

## Why This Implementation?

This version uses a proven QR code algorithm that generates **scannable QR codes** that work with all standard QR readers. The previous implementation had issues with data encoding and error correction that caused scanning failures.

## License

MIT License - Free to use for any purpose.

---

**Note:** This application runs entirely in your browser. No data is sent to any server. All QR code generation happens client-side.
