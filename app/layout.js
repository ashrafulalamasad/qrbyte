import { Space_Grotesk } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://qrbyte.vercel.app"
).replace(/\/$/, "");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "QrByte - Free QR Code Generator",
    template: "%s | QrByte",
  },
  description:
    "Generate high-quality QR codes instantly in your browser. Free, no signup required, with fast SVG and PNG downloads and privacy-first processing.",
  
  verification: {
    google: "tOL16GFOGBOOCyWx2Wv-E0B1nzd_d_kmPKQeVkmrW8Q",
  },

  keywords: [
    "free qr code generator",
    "instant qr code",
    "no login qr maker",
    "qr code maker online",
    "qr code svg download",
    "qr code png download",
    "high quality svg qr",
    "privacy-first qr generator",
    "client-side qr code tool",
    "qr code for urls",
    "qr code for text",
    "wifi qr code",
  ],
  authors: [{ name: "QrByte" }],
  creator: "QrByte",
  publisher: "QrByte",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "QrByte - Free QR Code Generator",
    description:
      "Generate high-quality QR codes instantly in your browser. Free, no signup required, with fast SVG and PNG downloads and privacy-first processing.",
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "QrByte",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "QrByte QR Code Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QrByte - Free QR Code Generator",
    description:
      "Generate high-quality QR codes instantly in your browser. Free, no signup required, with fast SVG and PNG downloads and privacy-first processing.",
    images: ["/twitter-image.png"],
  },
  icons: {
    icon: "/icon.jpg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body
        className={`${spaceGrotesk.className} overflow-x-hidden text-slate-900 antialiased`}
      >
        <div className="min-h-screen overflow-x-hidden">
          <Navbar />
          <ScrollToTop />
          <main className="mx-auto w-full overflow-x-hidden px-4 pb-16 pt-28 sm:pt-32">
            {children}
          </main>
          <Footer />
          <Analytics />
        </div>
      </body>
    </html>
  );
}
