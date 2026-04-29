import Link from "next/link";
import { siteUrl } from "../../lib/site-url";

export const metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about QR codes and how QrByte works, including privacy, pricing, and download quality.",
  keywords: [
    "qr code faq",
    "qr code questions",
    "qr code expiration",
    "free qr code generator faq",
    "qr code svg vs png",
    "qr code privacy",
    "qr code scan issues",
    "what is a qr code",
    "qr code commercial use",
    "qr code printing faq",
  ],
  alternates: {
    canonical: "/faq",
  },
};

const faqs = [
  {
    question: "Is QrByte free to use?",
    answer:
      "Yes. QrByte is free for personal and commercial use, with no login or subscription required.",
  },
  {
    question: "Do QR codes expire?",
    answer:
      "No. QR codes do not expire on their own. If you encode a URL, the code works as long as that URL stays active.",
  },
  {
    question: "Is my data uploaded to a server?",
    answer:
      "No. The QR code is generated directly in your browser. We do not store or transmit your content.",
  },
  {
    question: "Can I use QrByte for client work or commercial projects?",
    answer:
      "Absolutely. You can use the generated QR codes anywhere, including client deliverables and product packaging.",
  },
  {
    question: "Why does my QR code look blurry when printed?",
    answer:
      "Use the SVG download for print. SVG stays sharp at any size, while PNG can blur if scaled up too much.",
  },
  {
    question: "How much text can a QR code hold?",
    answer:
      "It depends on the content. Shorter text scans faster and more reliably, so keep it concise when possible.",
  },
  {
    question: "Can I change colors or size?",
    answer:
      "QrByte focuses on fast, high-quality output. You can edit the SVG after download if you need custom colors.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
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
      name: "FAQ",
      item: `${siteUrl}/faq`,
    },
  ],
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-10 text-center animate-fade-up">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-black">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Quick answers about QR codes, privacy, and how QrByte works.
        </p>
        <p className="mt-3 text-base text-slate-600">
          Find details on expiration, download quality, and tips for the best
          scanning results.
        </p>
      </div>

      <div className="grid gap-4">
        {faqs.map((item) => (
          <div
            key={item.question}
            className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-900">
              {item.question}
            </h2>
            <p className="mt-2 text-slate-700">{item.answer}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white/80 p-6 text-slate-700 shadow-sm">
        <p>
          Still have questions? Start with the guide, or head back to the
          generator to test your content.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/guide"
            className="inline-flex items-center justify-center rounded-full border-2 border-black px-5 py-2 text-sm font-bold text-black transition-colors hover:bg-black hover:text-white"
          >
            Read the guide
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border-2 border-black px-5 py-2 text-sm font-bold text-black transition-colors hover:bg-black hover:text-white"
          >
            Go to QrByte
          </Link>
        </div>
      </div>

      <section className="mt-10 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">
          Quick answer summary
        </h2>
        <p className="mt-3 text-slate-700">
          QR codes do not expire by themselves, free use is supported, and the
          best scan results usually come from short content, strong contrast,
          and a clean print size.
        </p>
        <p className="mt-3 text-slate-700">
          If you need to share a URL or a message quickly, QrByte keeps the
          process simple and local so the content stays under your control.
        </p>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </div>
  );
}
