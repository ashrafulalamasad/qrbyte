import Link from "next/link";
import { siteUrl } from "../../lib/site-url";

export const metadata = {
  title: "Guide",
  description:
    "Learn how to generate, download, and use QR codes with QrByte in seconds, plus best practices for scanning, printing, sharing, WiFi setup, and QR code design.",
  keywords: [
    "qr code guide",
    "how to make qr code",
    "qr code best practices",
    "qr code printing tips",
    "wifi qr code format",
    "qr code svg vs png",
    "qr code scanner tips",
    "qr code tutorial",
    "create qr code from text",
    "create qr code from url",
    "qr code download guide",
    "qr code sharing tips",
    "qr code design guide",
    "qr code mobile scanning",
    "wifi qr code setup",
  ],
  alternates: {
    canonical: "/guide",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${siteUrl}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Guide",
      item: `${siteUrl}/guide`,
    },
  ],
};

const steps = [
  "Paste a URL, text, or message into the input field.",
  "QrByte generates a QR code automatically as you type.",
  "Check the preview and confirm the content is correct.",
  "Download SVG for crisp print or PNG for quick sharing.",
  "Test the QR code with multiple devices before publishing.",
];

const tips = [
  "Keep content short to improve scan speed and reliability.",
  "Use SVG for print materials so the code stays sharp at any size.",
  "Maintain high contrast between the QR code and its background.",
  "Leave quiet space around the code so scanners can detect edges.",
];

const useCases = [
  "Restaurant menus, flyers, and event posters.",
  "Business cards and email signatures.",
  "Product packaging and warranty information.",
  "WiFi access cards for guests or teams.",
];

export default function GuidePage() {
  return (
    <div className="guide-page mx-auto w-full max-w-5xl px-1 sm:px-0">
      <div className="mb-10 text-center animate-fade-up">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-black">
          How to Use QrByte
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Generate a QR code in seconds with no login and no extra steps. Just
          type and download.
        </p>
        <p className="mt-3 text-base text-slate-600">
          This guide covers reliable scanning, print-ready exports, and the
          fastest way to share your QR codes anywhere.
        </p>
      </div>

      <div className="grid w-full max-w-full gap-6 overflow-x-hidden">
        <section className="w-full max-w-full overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6 max-[460px]:px-4">
          <h2 className="text-2xl font-bold text-slate-900">Step-by-step</h2>
          <ol className="guide-card mt-4 w-full list-none space-y-3 p-0 text-slate-700">
            {steps.map((step, index) => (
              <li key={step} className="guide-step flex w-full gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-black text-sm font-bold text-black">
                  {index + 1}
                </span>
                <span className="guide-step-text min-w-0 flex-1 wrap-break-word">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="w-full max-w-full overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6 max-[460px]:px-4">
          <h2 className="text-2xl font-bold text-slate-900">WiFi QR format</h2>
          <p className="mt-3 max-[460px]:text-sm text-slate-700">
            For WiFi access, use the standard format below in the input field,
            then download the code:
          </p>
          <pre className="mt-4 whitespace-pre-wrap break-all rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            {"WIFI:T:WPA;S:YourNetworkName;P:YourPassword;;"}
          </pre>
          <p className="mt-3 max-[460px]:text-sm text-slate-700">
            Replace the values with your network details. Use T:WPA, T:WEP, or
            T:nopass as needed.
          </p>
        </section>

        <section className="grid w-full max-w-full gap-6 md:grid-cols-2">
          <div className="w-full max-w-full overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6 max-[460px]:px-4">
            <h2 className="text-2xl font-bold text-slate-900">Best results</h2>
            <ul className="mt-4 space-y-2 pl-5 text-slate-700 list-disc max-[460px]:text-sm">
              {tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-full overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6 max-[460px]:px-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Popular use cases
            </h2>
            <ul className="mt-4 space-y-2 pl-5 text-slate-700 list-disc max-[460px]:text-sm">
              {useCases.map((useCase) => (
                <li key={useCase}>{useCase}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="w-full max-w-full overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6 max-[460px]:px-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Before you publish
          </h2>
          <p className="mt-3 max-[460px]:text-sm text-slate-700">
            Test the QR code with at least two different devices before printing
            or sharing it. That helps you catch spacing issues, long content, or
            accidental line breaks early.
          </p>
          <p className="mt-3 max-[460px]:text-sm text-slate-700">
            If the result is for a flyer or a product label, keep the message
            short and direct. Shorter content usually scans faster and is easier
            to maintain over time.
          </p>
          <p className="mt-3 max-[460px]:text-sm text-slate-700">
            For best readability, leave enough quiet space around the QR code,
            avoid low-contrast colors, and test the output after download before
            printing or publishing.
          </p>
        </section>

        <section className="w-full max-w-full overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6 max-[460px]:px-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Ready to generate?
          </h2>
          <p className="mt-3 max-[460px]:text-sm text-slate-700">
            Head back to the generator and create your QR code instantly.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center justify-center rounded-full border-2 border-black px-6 py-3 font-bold text-black transition-colors hover:bg-black hover:text-white"
          >
            Go to QrByte
          </Link>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </div>
    </div>
  );
}
