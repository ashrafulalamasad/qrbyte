import Link from "next/link";
import { siteUrl } from "../../lib/site-url";

export const metadata = {
  title: "About",
  description:
    "Learn the story behind QrByte and why privacy, speed, and simplicity are core to the QR code generator.",
  keywords: [
    "about qrbyte",
    "privacy-first qr code generator",
    "client-side qr code tool",
    "instant qr generator",
    "free qr code maker",
    "browser-based qr code generator",
    "secure qr code tool",
    "no signup qr generator",
  ],
  alternates: {
    canonical: "/about",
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
      name: "About",
      item: `${siteUrl}/about`,
    },
  ],
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-10 text-center animate-fade-up">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-black">
          About QrByte
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          QrByte was built to remove friction. No accounts, no waiting, just a
          fast QR code generator that respects your privacy.
        </p>
        <p className="mt-3 text-base text-slate-600">
          We focus on speed, clarity, and reliable downloads so you can move
          from idea to QR code in seconds.
        </p>
      </div>

      <div className="grid gap-6">
        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Built for speed</h2>
          <p className="mt-3 text-slate-700">
            QrByte runs entirely in the browser. As soon as you type, the QR
            code updates instantly. There are no server round trips, so the
            experience stays smooth and responsive.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Privacy by design
          </h2>
          <p className="mt-3 text-slate-700">
            Your content never leaves your device. We do not store the text or
            links you enter. This approach keeps sensitive data private and
            gives you full control over what you share.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Made for real work
          </h2>
          <p className="mt-3 text-slate-700">
            The generator produces high-quality SVG and PNG files that work for
            print, packaging, or digital sharing. Whether you are shipping
            products or hosting an event, QrByte keeps it simple.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Always instant, always free
          </h2>
          <p className="mt-3 text-slate-700">
            QrByte is a lightweight utility. There is no signup and no paywall.
            Our mission is to make QR codes easy for everyone.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center justify-center rounded-full border-2 border-black px-6 py-3 font-bold text-black transition-colors hover:bg-black hover:text-white"
          >
            Try the generator
          </Link>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Our philosophy</h2>
          <p className="mt-3 text-slate-700">
            A simple utility should feel immediate. QrByte is designed to stay
            out of your way, keep the interface readable, and produce a reliable
            result every time.
          </p>
          <p className="mt-3 text-slate-700">
            We prioritize predictable output and privacy over account systems,
            dashboards, or unnecessary settings.
          </p>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </div>
  );
}
