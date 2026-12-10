import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./site-icons";

const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#businesses", label: "For businesses" },
  { href: "/#creators", label: "For creators" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-primary/10 bg-background/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex min-h-[100px] items-center justify-between gap-5">          <Link
            href="/"
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="KreatorLab home"
          >
            <Image
              src="/logo.jpg"
              alt="KreatorLab"
              width={200}
              height={80}
               priority
              className="h-20 w-auto object-contain sm:h-24"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 text-sm font-medium text-text/70 lg:flex"
          >
            {navLinks.map((link) => (
              <Link key={link.href} className="transition hover:text-primary" href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden text-sm font-semibold text-text/80 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:inline"
            >
              Log in
            </Link>
            <Link className={buttonClass} href="/signup">
              Sign up <ArrowRight />
            </Link>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="mobile-nav -mx-1 flex gap-4 overflow-x-auto pb-3 text-sm font-medium text-text/70 lg:hidden"
        >
          {navLinks.map((link) => (
            <Link key={link.href} className="shrink-0 hover:text-primary" href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="shrink-0 font-semibold text-primary sm:hidden" href="/login">
            Log in
          </Link>
        </nav>
      </div>
    </header>
  );
}