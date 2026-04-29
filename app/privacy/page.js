import { siteUrl } from "../../lib/site-url";

export const metadata = {
  title: "Privacy Policy",
  description:
    "QrByte privacy policy explaining how data is handled for the QR code generator, including local processing and no-login usage.",
  keywords: [
    "qrbyte privacy policy",
    "qr code generator privacy",
    "no login qr code",
    "client-side qr code tool",
    "privacy-first qr generator",
    "local qr code generation",
    "browser qr code privacy",
    "no tracking qr generator",
  ],
  alternates: {
    canonical: "/privacy",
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
      name: "Privacy Policy",
      item: `${siteUrl}/privacy`,
    },
  ],
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-10 text-center animate-fade-up">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-black">
          Privacy Policy
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Effective date: April 28, 2026
        </p>
        <p className="mt-3 text-base text-slate-600">
          We keep this policy simple and transparent so you know exactly how
          your data is handled.
        </p>
      </div>

      <div className="space-y-6 text-slate-700">
        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Overview</h2>
          <p className="mt-3">
            QrByte is a client-side QR code generator. Your input is processed
            locally in your browser, which means we do not receive or store the
            content you encode.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Information we collect
          </h2>
          <p className="mt-3">
            We do not collect personal data, account information, or the QR
            content you generate. QrByte does not require a login and does not
            send your text or links to a server.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Analytics and cookies
          </h2>
          <p className="mt-3">
            QrByte does not use tracking cookies or analytics by default. If
            analytics are introduced in the future, this policy will be updated
            to explain the change.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Third-party services
          </h2>
          <p className="mt-3">
            The app runs without external APIs. Any outbound links you choose to
            encode are controlled by you and not by QrByte.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Data retention</h2>
          <p className="mt-3">
            Because we do not collect your QR content, there is nothing to
            retain. All generation happens locally on your device.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Contact</h2>
          <p className="mt-3">
            If you have questions about this policy, please reach out to the
            QrByte team through the contact information provided on this site.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Why local processing matters
          </h2>
          <p className="mt-3">
            Local processing reduces exposure because the text you type never
            needs to travel to a server before the QR image is created. That
            keeps the workflow faster and more private.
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
