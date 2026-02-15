# QrByte - Free QR Code Generator

Lightweight, client-side QR code generator built with Next.js and Tailwind CSS. Runs entirely in the browser — no external APIs, no tracking.

## Quick Summary

- Generate scannable QR codes from any text or URL.
- Download as SVG or PNG directly from the browser.
- Fully client-side: content never leaves your machine.
- Minimal, responsive UI — optimized for local development and self-hosting.

## Current (Hardcoded) Behavior

- Output size: 300×300 pixels (fixed in the app).
- Foreground color: black (#000000).
- Background color: white (#ffffff).
- No UI options for color or size — these values are currently hardcoded.
- All logic (encoding, error correction, matrix generation, SVG rendering, PNG export) runs in-browser.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000` to use the app.

## Production Build (Local)

Build and run the app locally in production mode:

```bash
npm run build
npm run start
```

This starts a Next.js production server on the default port (usually `3000`). If your setup uses a static export (`next export`), you can run the exported site with any static server, for example `npx serve out`.

## How To Use

- Enter your URL or text into the textarea.
- The QR preview updates automatically.
- Use **Download SVG** to save a vector copy, or **Download PNG** to save image.

Notes:

- All downloads happen in-browser — no data is uploaded.

## Privacy & License

- This app runs entirely on the client. No analytics or remote requests are performed by default.
- MIT License — see project for details.

