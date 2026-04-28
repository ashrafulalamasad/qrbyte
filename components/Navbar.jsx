"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/guide", label: "Guide" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const pathname = usePathname();
  return <NavbarContent key={pathname} pathname={pathname} />;
}

function NavbarContent({ pathname }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handlePointerDown = (event) => {
      const target = event.target;
      const clickedInsideMenu = menuRef.current?.contains(target);
      const clickedToggleButton = toggleButtonRef.current?.contains(target);

      if (!clickedInsideMenu && !clickedToggleButton) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  const handleNavClick = (href) => (event) => {
    if (pathname === href) {
      event.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const isActive = (href) => pathname === href;

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={handleNavClick("/")}
        >
          <Image
            src="/icon.jpg"
            alt="QrByte logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-sm border-2 border-black shadow-sm"
          />
          <span className="text-4xl font-extrabold tracking-tight text-black transition-colors group-hover:text-amber-700">
            QrByte
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-lg font-semibold text-black md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-slate-900 ${
                isActive(link.href)
                  ? "nav-link-active text-black"
                  : "link-underline text-black"
              }`}
              onClick={handleNavClick(link.href)}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span
            className={`block h-0.5 w-6 bg-black transition-all duration-300 ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-black transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-black transition-all duration-300 ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        ref={menuRef}
        id="mobile-nav"
        className={`fixed right-0 top-16.5 z-40 w-64 max-w-[calc(100vw-1rem)] border-l border-slate-200 bg-white shadow-xl backdrop-blur transition-transform duration-300 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col gap-2 p-4 text-black">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-slate-900 text-white"
                  : "link-underline text-black hover:text-slate-900"
              }`}
              onClick={handleNavClick(link.href)}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {menuOpen ? (
        <div
          className="fixed inset-0 top-16.5 z-30 bg-black/20 md:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      ) : null}
    </header>
  );
}
