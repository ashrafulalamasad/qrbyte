import { siteUrl } from "../../lib/site-url";

export const metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for the QrByte QR code generator, outlining permitted use, limitations, and updates.",
  keywords: [
    "qrbyte terms",
    "qr code generator terms of service",
    "free qr code maker terms",
    "qr code usage policy",
    "browser qr generator terms",
    "commercial qr code use",
    "free utility terms",
  ],
  alternates: {
    canonical: "/terms",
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
      name: "Terms of Service",
      item: `${siteUrl}/terms`,
    },
  ],
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-10 text-center animate-fade-up">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-black">
          Terms of Service
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Effective date: April 28, 2026
        </p>
        <p className="mt-3 text-base text-slate-600">
          These terms explain how you can use QrByte and what to expect when you
          do.
        </p>
      </div>

      <div className="space-y-6 text-slate-700">
        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Acceptance of terms
          </h2>
          <p className="mt-3">
            By accessing or using QrByte, you agree to these Terms of Service.
            If you do not agree, please do not use the service.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Permitted use</h2>
          <p className="mt-3">
            QrByte is provided as a free utility. You may use it for personal or
            commercial purposes, provided you comply with all applicable laws
            and do not misuse the service.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Prohibited activities
          </h2>
          <p className="mt-3">
            You agree not to use QrByte to generate QR codes for illegal,
            harmful, or deceptive content, and not to interfere with the
            operation or security of the service.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Disclaimer</h2>
          <p className="mt-3">
            QrByte is provided on an &quot;as is&quot; and &quot;as
            available&quot; basis without warranties of any kind. We do not
            guarantee that the service will be uninterrupted or error-free.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Limitation of liability
          </h2>
          <p className="mt-3">
            To the fullest extent permitted by law, QrByte and its team will not
            be liable for any indirect, incidental, or consequential damages
            arising from your use of the service.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Changes to these terms
          </h2>
          <p className="mt-3">
            We may update these terms from time to time. Continued use of QrByte
            after changes means you accept the updated terms.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Contact</h2>
          <p className="mt-3">
            If you have questions about these terms, please reach out using the
            contact information available on this site.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Practical note</h2>
          <p className="mt-3">
            Because QrByte is a free utility, the service may evolve over time,
            but the core goal stays the same: a fast, privacy-focused QR
            generator for everyday use.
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
