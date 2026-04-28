import Image from "next/image";
import Link from "next/link";

const linkClassName = "footer-link text-slate-800 hover:text-red-600";

export default function Footer() {
  return (
    <footer className="mt-16 w-full border-t border-slate-300 bg-white/80">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6">
        <div className="sm:hidden">
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <Image
                src="/icon.jpg"
                alt="QrByte logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-sm border-2 border-black shadow-sm"
              />
              <span className="text-3xl font-extrabold tracking-tight text-black">
                QrByte
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-800">
              Generate high-quality QR codes instantly. Free, no signup
              required.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-0">
            <div className="col-span-2">
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-black">
                Quick Links
              </h4>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-0 min-[360px]:gap-x-3 min-[420px]:gap-x-4">
                <li>
                  <Link href="/" className={linkClassName}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/guide" className={linkClassName}>
                    Guide
                  </Link>
                </li>
                <li>
                  <Link href="/about" className={linkClassName}>
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className={linkClassName}>
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-black">
                Legal
              </h4>
              <ul className="mt-2 space-y-1.5">
                <li>
                  <Link href="/privacy" className={linkClassName}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className={linkClassName}>
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="hidden sm:flex sm:items-start sm:justify-around">
          <div className="shrink-0">
            <div className="flex items-center gap-3">
              <Image
                src="/icon.jpg"
                alt="QrByte logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-sm border-2 border-black shadow-sm"
              />
              <span className="text-3xl font-extrabold tracking-tight text-black">
                QrByte
              </span>
            </div>
            <p className="mt-2 max-w-xs text-sm text-slate-800">
              Generate high-quality QR codes instantly. Free, no signup
              required.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-black">
              Quick Links
            </h4>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 md:gap-x-8 lg:gap-x-12 xl:gap-x-16">
              <li>
                <Link href="/" className={linkClassName}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/guide" className={linkClassName}>
                  Guide
                </Link>
              </li>
              <li>
                <Link href="/about" className={linkClassName}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/faq" className={linkClassName}>
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-black">
              Legal
            </h4>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/privacy" className={linkClassName}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={linkClassName}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-300 pt-5 text-center text-sm text-slate-700 sm:mt-8 sm:pt-6">
          &copy; 2026 QrByte. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
