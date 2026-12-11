"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "./site-icons";

const buttonClass =
  "inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2 rounded-full bg-[#0f5c5c] px-5 sm:px-7 py-2.5 text-sm sm:text-base font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-primary hover:shadow-xl hover:shadow-primary/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary whitespace-nowrap";

// Animated accent underline on hover
const linkClass =
  "relative whitespace-nowrap py-2 transition-colors hover:text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#businesses", label: "For businesses" },
  { href: "/#creators", label: "For creators" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Taller bar: 80px on phones up to 104px on large screens */}
        <div className="flex min-h-20 items-center justify-between gap-4 sm:min-h-24 lg:min-h-[104px] lg:gap-8">
          {/* Logo and brand name */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:gap-3"
            aria-label="KreatorLab home"
          >
            <Image
              src="/logo.png"
              alt=""
              width={400}
              height={160}
              priority
              className="h-12 w-auto object-contain sm:h-14 lg:h-16"
            />

            <span className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-[2rem]">
              Kreator<span className="text-accent">Lab</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center justify-center gap-8 text-base font-semibold text-text/80 xl:flex 2xl:gap-12 2xl:text-lg"
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <Link
              href="/login"
              className="hidden whitespace-nowrap rounded-full px-2 py-2 text-base font-bold text-text/80 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline 2xl:text-lg"
            >
              Log in
            </Link>

            <Link className={buttonClass} href="/signup">
              Sign up <ArrowRight />
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white/70 text-text transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-12 sm:w-12 xl:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {open ? (
                  <>
                    <path d="M5 5l12 12" />
                    <path d="M17 5L5 17" />
                  </>
                ) : (
                  <>
                    <path d="M3 6h16" />
                    <path d="M3 11h16" />
                    <path d="M3 16h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile and tablet menu */}
        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="max-h-[calc(100svh-6rem)] overflow-y-auto border-t border-primary/10 pb-5 pt-3 xl:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-semibold text-text/85 transition hover:bg-primary/5 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li className="sm:hidden">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-bold text-primary transition hover:bg-primary/5"
                >
                  Log in
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}