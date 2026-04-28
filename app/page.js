import QRGenerator from "../components/QRGenerator";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://qrbyte.vercel.app"
).replace(/\/$/, "");

export const metadata = {
  title: "QrByte | 100% Free Instant QR Code Generator - No Login Required",
  description:
    "Create high-quality QR codes instantly in your browser. Free, no login required, with SVG and PNG downloads that stay sharp for print and digital use.",
  keywords: [
    "instant qr code generator",
    "free qr code maker",
    "no login qr code",
    "qr code svg download",
    "qr code png download",
    "privacy-first qr generator",
    "client-side qr code",
    "qr code for urls",
    "qr code for text",
    "wifi qr code",
    "qr code generator online",
    "free svg qr code",
    "free png qr code",
    "fast qr code maker",
  ],
  alternates: {
    canonical: "/",
  },
};

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "QrByte",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  url: siteUrl,
  description:
    "Generate high-quality QR codes instantly in your browser. Free, no signup required, with privacy-first processing and sharp downloads for web or print.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Instant QR generation",
    "No login required",
    "SVG and PNG downloads",
    "Works fully in the browser",
  ],
  publisher: {
    "@type": "Organization",
    name: "QrByte",
  },
};

export default function Home() {
  return (
    <>
      <QRGenerator />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
    </>
  );
}
