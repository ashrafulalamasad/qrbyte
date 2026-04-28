"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import {
  createQRMatrix,
  matrixToSVG,
  svgToPng,
  downloadFile,
} from "../lib/qr-generator";

export default function QRGenerator() {
  const [text, setText] = useState("https://example.com");
  const size = 300;
  const [svgContent, setSvgContent] = useState("");
  const [error, setError] = useState("");

  const generateQR = useCallback(() => {
    try {
      setError("");

      if (!text.trim()) {
        setError("Please enter some text to generate QR code");
        setSvgContent("");
        return;
      }

      const matrix = createQRMatrix(text, "M");

      const svg = matrixToSVG(matrix, {
        size,
        foreground: "#000000",
        background: "#ffffff",
      });

      setSvgContent(svg);
    } catch (err) {
      console.error("QR Generation Error:", err);
      if (err.message.includes("too long")) {
        setError(
          "Text is too long for this QR code version. Please shorten your content.",
        );
      } else {
        setError("Failed to generate QR code. Please try again.");
      }
      setSvgContent("");
    }
  }, [text]);

  useEffect(() => {
    const timer = setTimeout(() => {
      generateQR();
    }, 300);
    return () => clearTimeout(timer);
  }, [generateQR]);

  const handleDownloadSVG = () => {
    if (svgContent) {
      downloadFile(svgContent, "qrcode.svg", "image/svg+xml");
    }
  };

  const handleDownloadPNG = async () => {
    if (svgContent) {
      try {
        const pngBlob = await svgToPng(svgContent, size, size);
        downloadFile(pngBlob, "qrcode.png", "image/png");
      } catch (err) {
        setError("Failed to convert to PNG: " + err.message);
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-12 sm:mb-16 text-center animate-fade-up">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="relative">
            {/* <div className="absolute inset-0 bg-linear-to-br from-purple-400 to-indigo-600 rounded-2xl blur-xl opacity-30 animate-pulse"></div> */}
            <Image
              src="/icon.jpg"
              alt="QrByte logo"
              width={56}
              height={56}
              className="h-14 relative rounded-sm shadow-lg border-2 border-black"
            />
          </div>
          <h1 className="text-6xl sm:text-7xl font-extrabold text-black tracking-tight">
            QrByte
          </h1>
        </div>
        <p className="text-slate-800 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
          Generate high-quality QR codes instantly. Professional, reliable, and
          ready to download.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left Column - Input */}
        <div className="order-2 lg:order-1">
          <div className="space-y-6">
            {/* Content Input */}
            <div className="space-y-3">
              <label className="block text-2xl font-bold text-slate-900 tracking-tight">
                Enter your content
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder=""
                rows={6}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-2xl
                           text-slate-900 placeholder-slate-400
                           focus:ring-4 focus:ring-purple-500/20 focus:border-purple-600 outline-none
                           transition-all duration-300 resize-none shadow-sm hover:border-slate-400
                           bg-white font-medium"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleDownloadSVG}
                disabled={!svgContent || !!error}
                className="group relative flex-1 px-8 py-4 bg-white border-3 border-black text-black
                           font-bold rounded-full shadow-lg overflow-hidden
                           transition-all duration-300
                           hover:scale-105 hover:shadow-2xl cursor-pointer
                           disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg"
              >
                <span className="absolute inset-0 bg-black transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                  Download SVG
                </span>
              </button>
              <button
                onClick={handleDownloadPNG}
                disabled={!svgContent || !!error}
                className="group relative flex-1 px-8 py-4 bg-amber-600 text-black hover:text-white border-3 border-black
                           font-bold rounded-full shadow-lg overflow-hidden
                           transition-all duration-300
                           hover:scale-105 hover:shadow-2xl cursor-pointer
                           disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg"
              >
                <span className="absolute inset-0 bg-green-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                <span className="relative z-10 transition-colors duration-300">
                  Download PNG
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - QR Preview */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative max-w-sm w-full">
            <div className="absolute -inset-1 bg-amber-600 rounded-3xl blur opacity-20 animate-pulse"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl border-4 border-black p-4 flex items-center justify-center aspect-square">
              {error ? (
                <div className="text-center p-4">
                  <div className="mb-4 text-red-500">
                    <svg
                      className="w-12 h-12 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                  </div>
                  <p className="text-slate-800 font-bold text-sm">{error}</p>
                </div>
              ) : svgContent ? (
                <div className="w-full aspect-square flex items-center justify-center bg-linear-to-br from-slate-50 to-white rounded-2xl border-2 border-slate-200 p-6">
                  <div
                    dangerouslySetInnerHTML={{ __html: svgContent }}
                    className="w-full h-full [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain"
                  />
                </div>
              ) : (
                <div className="text-slate-500 text-center">
                  <div className="animate-pulse">
                    <div className="w-16 h-16 mx-auto mb-3 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
                    <p className="text-sm font-bold">Generating...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 max-w-3xl mx-auto text-center text-base sm:text-lg text-slate-700 leading-relaxed">
        No signup, no tracking, and no waiting. Your content stays on your
        device while you download clean SVG or PNG files.
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            Why QrByte is fast
          </h2>
          <p className="mt-3 text-slate-700">
            The QR code is generated in the browser as you type, so there is no
            submit step, no wait time, and no dependency on remote services.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">When to use SVG</h2>
          <p className="mt-3 text-slate-700">
            SVG is the best choice for print, packaging, posters, and any layout
            where the QR code must stay crisp at multiple sizes.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            When PNG is enough
          </h2>
          <p className="mt-3 text-slate-700">
            PNG is ideal for quick digital sharing, social posts, and
            lightweight assets where a simple image file is the most practical
            format.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            Best scanning tips
          </h2>
          <p className="mt-3 text-slate-700">
            Keep the content short, maintain strong contrast, and leave enough
            padding around the code so scanners can detect it quickly.
          </p>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm lg:col-span-2">
          <h2 className="text-2xl font-bold text-slate-900">
            Common use cases
          </h2>
          <p className="mt-3 text-slate-700">
            QrByte works well for product pages, menus, event flyers, WiFi
            sharing, business cards, classroom handouts, and any place where a
            fast scan is more useful than a long link.
          </p>
          <p className="mt-3 text-slate-700">
            Because the generator stays client-side, the workflow is simple:
            type, preview, and download. That keeps the experience lightweight
            for both first-time users and repeat visitors.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Privacy-first design
          </h2>
          <p className="mt-3 text-slate-700">
            Your data remains in the browser. We do not ask for an account, and
            we do not need your content on a server to create the QR code.
          </p>
          <p className="mt-3 text-slate-700">
            That makes QrByte a practical choice for quick tasks and sensitive
            links alike.
          </p>
        </section>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Fast browser workflow
          </h2>
          <p className="mt-3 text-slate-700">
            Everything happens locally, so the page stays responsive even when
            you paste longer content. That makes QrByte a good fit for quick
            scans and repeated use.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            No account friction
          </h2>
          <p className="mt-3 text-slate-700">
            There is no signup flow, email step, or dashboard to manage. You
            type, preview, and download, which keeps the task focused and fast.
          </p>
        </section>
      </div>
    </div>
  );
}
