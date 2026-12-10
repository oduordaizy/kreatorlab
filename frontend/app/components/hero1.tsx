
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "./site-icons";

/* -------------------------------------------------------------------------- */
/*  Creator images                                                            */
/* -------------------------------------------------------------------------- */

// Add your creator portraits to public/images/creators/
// Use large, high-quality vertical portraits.

const creators = [
  "/creator1.jpg",
  "/creator2.jpg",
  "/creator3.jpg",
  "/images/creators/creator4.jpg",
  "/images/creators/creator5.jpg",
  "/images/creators/creator6.jpg",
];

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

type Audience = "business" | "influencer";

const content: Record<
  Audience,
  {
    before: string;
    highlight: string;
    after: string;
    text: string;
    cta: string;
    cards: { dot: string; title: string; text: string }[];
  }
> = {
  business: {
    before: "Get ",
    highlight: "influencers",
    after: " who fit your brand.",
    text: "Post a brief, get matched with creators your customers already follow, and agree on the work in one place.",
    cta: "Post a brief",
    cards: [
      {
        dot: "bg-accent",
        title: "New brief posted",
        text: "Café seeking food creators",
      },
      {
        dot: "bg-highlight",
        title: "Creator matched",
        text: "@amina fits your brief",
      },
      {
        dot: "bg-primary",
        title: "Post is live",
        text: "Your reel just went out",
      },
    ],
  },

  influencer: {
    before: "Get paid to work with ",
    highlight: "brands",
    after: " you love.",
    text: "Browse real briefs from businesses, pitch the ones you like, and turn your content into income.",
    cta: "Find collabs",
    cards: [
      {
        dot: "bg-accent",
        title: "New brief for you",
        text: "Salon wants 2 reels",
      },
      {
        dot: "bg-highlight",
        title: "You're a match",
        text: "Brew & Co picked you",
      },
      {
        dot: "bg-primary",
        title: "Deal agreed",
        text: "Ready to create",
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/*  Hooks                                                                     */
/* -------------------------------------------------------------------------- */

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);

    const update = () => setMatches(mq.matches);

    update();

    mq.addEventListener("change", update);

    return () => mq.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/* -------------------------------------------------------------------------- */
/*  Moving creator background                                                 */
/* -------------------------------------------------------------------------- */

function CreatorImageWall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 hidden overflow-hidden md:block"
    >
      <div className="absolute inset-0 flex flex-col justify-center gap-8 py-10">

        {/* Top row */}
        <div className="creator-marquee flex w-max gap-8">
          {[...creators, ...creators].map((src, i) => (
            <div
              key={`top-${i}`}
              className="h-[320px] w-[230px] shrink-0 -translate-y-4 overflow-hidden rounded-[2rem] sm:h-[390px] sm:w-[280px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="creator-marquee creator-marquee-slow flex w-max gap-8">
          {[...creators].reverse().concat([...creators].reverse()).map((src, i) => (
            <div
              key={`bottom-${i}`}
              className="h-[320px] w-[230px] shrink-0 translate-y-4 overflow-hidden rounded-[2rem] sm:h-[390px] sm:w-[280px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* White wash: protects text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 via-40% to-background/35" />

      {/* Top and bottom fading */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background" />

      {/* Soft right-side fade */}
      <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background/40 to-transparent" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Phone showreel                                                            */
/* -------------------------------------------------------------------------- */

const clips = [
  {
    src: "/videos/clip-1.mp4",
    poster: "/videos/clip-1.jpg",
    label: "Café × @amina",
  },
  {
    src: "/videos/clip-2.mp4",
    poster: "/videos/clip-2.jpg",
    label: "Salon × @david",
  },
  {
    src: "/videos/clip-3.mp4",
    poster: "/videos/clip-3.jpg",
    label: "Boutique × @wanjiru",
  },
  {
    src: "/videos/clip-4.mp4",
    poster: "/videos/clip-4.jpg",
    label: "Gym × @kevin",
  },
];

function PhoneReel({ reduced }: { reduced: boolean }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);

  const clip = clips[index];

  function goTo(next: number) {
    setProgress(0);
    setIndex(next % clips.length);
    setPlaying(true);
  }

  function togglePlay() {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="rounded-[2.75rem] bg-text p-2.5 shadow-2xl shadow-primary/30">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[2.2rem] bg-text">

        {/* Phone notch */}
        <div className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-text" />

        {reduced ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={clip.poster}
            alt={clip.label}
            className="h-full w-full object-cover"
          />
        ) : (
          <video
            key={clip.src}
            ref={videoRef}
            className="h-full w-full object-cover"
            src={clip.src}
            poster={clip.poster}
            autoPlay={playing}
            muted
            playsInline
            preload="auto"
            onTimeUpdate={(e) => {
              const video = e.currentTarget;

              if (video.duration) {
                setProgress(video.currentTime / video.duration);
              }
            }}
            onEnded={() => goTo(index + 1)}
            aria-label={`Sample collab: ${clip.label}`}
          />
        )}

        {/* Story progress bars */}
        <div className="absolute inset-x-4 top-10 z-20 flex gap-1">
          {clips.map((c, i) => (
            <button
              key={c.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show clip ${i + 1}: ${c.label}`}
              aria-current={i === index}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span
                className="block h-full rounded-full bg-white transition-[width] duration-300 ease-linear"
                style={{
                  width:
                    i < index
                      ? "100%"
                      : i === index
                        ? `${progress * 100}%`
                        : "0%",
                }}
              />
            </button>
          ))}
        </div>

        {/* Video caption */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-4 pt-20 text-white">
          <div>
            <p className="text-sm font-semibold">{clip.label}</p>
            <p className="text-xs text-white/75">Sample collab</p>
          </div>

          {!reduced && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause video" : "Play video"}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur transition hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {playing ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="2" y="1" width="3.5" height="12" rx="1" />
                  <rect x="8.5" y="1" width="3.5" height="12" rx="1" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M3 1.5v11l9-5.5-9-5.5z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const cardPositions = [
  "-left-8 top-14 sm:-left-28 [animation-delay:0s]",
  "-right-4 top-1/2 sm:-right-28 [animation-delay:-2s]",
  "-left-4 bottom-14 sm:-left-24 [animation-delay:-4s]",
];

export default function Hero() {
  const [audience, setAudience] = useState<Audience>("business");

  const reduced = useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );

  const c = content[audience];

  return (
    <section className="relative isolate overflow-hidden bg-background">

      {/* Moving creator photography */}
      {!reduced && <CreatorImageWall />}

      {/* Extra background wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/50 to-transparent"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-background to-transparent"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 py-24 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24 lg:py-36">

        {/* Copy */}
        <div className="relative z-10">

          {/* Audience switcher */}
          <div
            role="group"
            aria-label="I am a"
            className="inline-flex rounded-full border border-primary/15 bg-white p-1 text-sm font-semibold shadow-sm"
          >
            {(["business", "influencer"] as const).map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={audience === a}
                onClick={() => setAudience(a)}
                className={`min-h-10 rounded-full px-5 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  audience === a
                    ? "bg-primary text-white"
                    : "text-text/70 hover:text-primary"
                }`}
              >
                {a === "business"
                  ? "I'm a business"
                  : "I'm an influencer"}
              </button>
            ))}
          </div>

          {/* Main heading */}
          <div aria-live="polite" className="mt-10">
            <h1 className="max-w-3xl font-heading text-5xl font-bold leading-[1.08] tracking-tight text-text sm:text-6xl lg:text-7xl">
              {c.before}

              <span className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.08em] bottom-[0.08em] -z-10 h-[0.35em] -rotate-1 rounded-sm bg-highlight"
                />
                {c.highlight}
              </span>

              {c.after}
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-text/75 sm:text-xl">
              {c.text}
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={`/signup?role=${audience}`}
              className={`${buttonClass} bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90`}
            >
              {c.cta}
              <ArrowRight />
            </Link>

            <Link
              href="/#how-it-works"
              className={`${buttonClass} border border-primary/25 bg-white/80 text-primary hover:bg-white`}
            >
              See how it works
            </Link>
          </div>

          {/* Small trust statement */}
          <p className="mt-10 text-sm text-text/55">
            Made for businesses and creators building together.
          </p>
        </div>

        {/* Phone and floating cards */}
        <div className="relative z-10 mx-auto w-[260px] sm:w-[290px] lg:translate-x-4">

          <PhoneReel reduced={reduced} />

          {/* Floating notification cards */}
          {c.cards.map((card, i) => (
            <div
              key={`${audience}-${i}`}
              className={`absolute z-30 ${cardPositions[i]} ${
                reduced
                  ? ""
                  : "motion-safe:animate-[float_6s_ease-in-out_infinite]"
              }`}
            >
              <div
                className={`flex w-44 items-start gap-3 rounded-2xl border border-primary/10 bg-white/95 p-3 shadow-xl shadow-primary/10 backdrop-blur sm:w-52 ${
                  reduced
                    ? ""
                    : "motion-safe:animate-[fadeUp_0.4s_ease-out]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${card.dot}`}
                />

                <div>
                  <p className="text-sm font-semibold text-text">
                    {card.title}
                  </p>

                  <p className="text-xs text-text/65">
                    {card.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
