import { ArrowRight, BrandMark } from "./site-icons";

export default function Footer() {
  return (
    <footer className="bg-[#103f3f] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <BrandMark light />
          <span className="font-heading text-lg font-bold tracking-tight">
            KreatorLab
          </span>
        </a>
        <p className="max-w-xl text-sm leading-6 text-white/65">
          We only use your email to contact you about KreatorLab. Pilot sign-up
          collection is not connected in this preview.
        </p>
        <a
          href="#join"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-highlight hover:text-white"
        >
          Join the pilot <ArrowRight />
        </a>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-4 text-xs text-white/45 sm:px-8">
          KreatorLab
        </p>
      </div>
    </footer>
  );
}
