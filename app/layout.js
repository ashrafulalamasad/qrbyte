import { Space_Grotesk } from 'next/font/google';
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

export const metadata = {
  title: "QrByte - Free QR Code Generator | Create Custom QR Codes Online",
  description: "Generate custom QR codes instantly with QrByte. Free, fast, and secure QR code generator for URLs, text, email, and WiFi. No signup required. Works offline.",
  keywords: "QR code generator, free QR codes, custom QR codes, QR generator online, URL QR code, WiFi QR code, create QR code",
  authors: [{ name: "QrByte" }],
  creator: "QrByte",
  publisher: "QrByte",
  robots: "index, follow",
  openGraph: {
    title: "QrByte - Free QR Code Generator",
    description: "Generate custom QR codes instantly. Free, fast, and secure. No signup required.",
    type: "website",
    locale: "en_US",
    siteName: "QrByte",
  },
  twitter: {
    card: "summary_large_image",
    title: "QrByte - Free QR Code Generator",
    description: "Generate custom QR codes instantly. Free, fast, and secure. No signup required.",
  },
  // viewport: "width=device-width, initial-scale=1",
  // themeColor: "#4f46e5",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className={spaceGrotesk.className}>
        {children}
      </body>
    </html>
  );
}
