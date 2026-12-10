"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import { ArrowRight } from "./components/site-icons";
import Hero from "./components/hero1";

type Role = "business" | "creator";

const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const quietButtonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-heading text-3xl leading-tight font-bold tracking-tight text-text sm:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-4 text-base leading-7 text-text/70">{children}</p>
      )}
    </div>
  );
}

function Check() {
  return (
    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
        <path
          d="m3.5 8.25 3 3 6-6.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-text/80">
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const qrBlocks = [
  1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1,
  0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1,
  1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1,
];

export default function Home() {
  const [role, setRole] = useState<Role>("business");
  const [formNotice, setFormNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormNotice(
      "This form is a preview and isn’t connected yet. Your details have not been saved.",
    );
  }

  function selectRole(nextRole: Role) {
    setRole(nextRole);
    setFormNotice("");
  }

  return (
    <main>
      <Navbar />

      <Hero />

      <section className="border-y border-primary/10 bg-white/60">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading eyebrow="The problem" title="Likes don’t tell you who walked in.">
            Businesses pay for posts and get views, but can’t tell if anyone came.
            Creators do good work and can’t prove it. Both sides end up chasing
            replies in DMs and guessing.
          </SectionHeading>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: "01",
                title: "Views aren’t customers",
                text: "A popular post doesn’t always bring someone through the door.",
              },
              {
                icon: "02",
                title: "DMs get lost",
                text: "Campaign details and results shouldn’t disappear in a chat.",
              },
              {
                icon: "03",
                title: "Local deals are hard to find",
                text: "Good businesses and nearby creators need an easier way to meet.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-primary/10 bg-background p-6 sm:p-7"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-highlight/40 font-heading text-sm font-bold text-primary">
                  {item.icon}
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-text/65">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="How it works"
            title="Three steps, no guesswork."
          >
            A straightforward way to plan a local collaboration and see what
            came of it.
          </SectionHeading>
          <div className="relative mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Post or find a campaign.",
                text: "Businesses set a goal and offer in minutes. Creators browse local gigs and apply in one tap.",
                tag: "Make the match",
              },
              {
                number: "02",
                title: "Share your own code, link, or pass.",
                text: "Every creator gets a personal promo code, link, QR code, and digital pass.",
                tag: "Share it your way",
              },
              {
                number: "03",
                title: "See what really happened.",
                text: "Clicks, passes scanned, and codes used, shown next to how the post performed.",
                tag: "Know the results",
              },
            ].map((step) => (
              <article
                key={step.number}
                className="rounded-3xl border border-primary/10 bg-white p-7 shadow-[0_8px_32px_-24px_rgba(27,43,43,0.25)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-4xl font-bold text-primary/20">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-[#f6eee2] px-3 py-1.5 text-xs font-semibold text-text/65">
                    {step.tag}
                  </span>
                </div>
                <h3 className="mt-7 font-heading text-xl font-bold text-text">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-text/70">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="businesses" className="scroll-mt-28 bg-primary text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-highlight uppercase">
              For businesses
            </p>
            <h2 className="mt-4 max-w-lg font-heading text-3xl leading-tight font-bold sm:text-4xl">
              Spend with confidence.
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-white/70">
              Put your offer in front of people nearby, and see what happened
              after the post went live.
            </p>
            <FeatureList
              items={[
                "Launch a campaign in under two minutes.",
                "Give each creator their own code, link, or pass.",
                "See visits and redemptions next to what you spent.",
                "Choose a goal: foot traffic, website visits, or online sales.",
              ]}
            />
            <a
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-bold text-text transition hover:bg-highlight/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href="#join"
              onClick={() => selectRole("business")}
            >
              Join as a business <ArrowRight />
            </a>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white/65">
                  Your latest campaign
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold">
                  Weekend at Nia’s
                </h3>
              </div>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white/80">
                Example
              </span>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                ["12", "visits"],
                ["8", "codes used"],
                ["34", "link clicks"],
                ["KSh 5,000", "spent"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white p-4 text-text sm:p-5">
                  <p className="font-heading text-2xl font-bold tracking-tight">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-text/60">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-highlight p-4 text-text sm:p-5">
              <div>
                <p className="text-xs font-medium text-text/65">
                  Estimated sales
                </p>
                <p className="mt-1 font-heading text-2xl font-bold">
                  KSh 24,000
                </p>
              </div>
              <span className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold">
                Example
              </span>
            </div>
            <p className="mt-4 text-xs leading-5 text-white/60">
              Example figures for illustration only.
            </p>
          </div>
        </div>
      </section>

      <section id="creators" className="scroll-mt-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="order-2 rounded-3xl border border-primary/10 bg-white p-6 shadow-[0_12px_42px_-30px_rgba(27,43,43,0.35)] sm:p-8 lg:order-1">
            <div className="flex items-center gap-4">
              <div className="grid size-14 place-items-center rounded-full bg-[#f6d8cb] font-heading text-lg font-bold text-primary">
                M
              </div>
              <div>
                <p className="font-heading font-bold text-text">Maya W.</p>
                <p className="mt-1 text-sm text-text/60">Food &amp; city life · Nairobi</p>
              </div>
              <span className="ml-auto rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                Creator
              </span>
            </div>
            <div className="mt-6 rounded-2xl bg-background p-5">
              <p className="text-xs font-semibold tracking-wider text-text/50 uppercase">
                Your latest campaign
              </p>
              <p className="mt-2 font-heading text-lg font-bold text-text">
                New brunch menu at Nia’s
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Your link", "Your QR pass", "Your code"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-primary/10 bg-white px-3 py-1.5 text-xs font-medium text-text/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#e8f1eb] p-4">
              <div>
                <p className="text-xs font-medium text-text/60">
                  People who came from your post
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-primary">
                  12 visits
                </p>
              </div>
              <span className="grid size-10 place-items-center rounded-full bg-white text-primary">
                <ArrowRight />
              </span>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
              For creators
            </p>
            <h2 className="mt-4 max-w-lg font-heading text-3xl leading-tight font-bold tracking-tight text-text sm:text-4xl">
              Get local work, and prove it paid off.
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-text/70">
              Find businesses that fit your voice, then share what your work
              brought them.
            </p>
            <FeatureList
              items={[
                "Browse local campaigns that fit you.",
                "Apply in one tap.",
                "Get your own code, link, and QR code.",
                "Show businesses real results, not just follower counts.",
              ]}
            />
            <a
              className={`${buttonClass} mt-8`}
              href="#join"
              onClick={() => selectRole("creator")}
            >
              Join as a creator <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-primary/10 bg-[#f2ece2]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
              A clearer picture
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-tight font-bold tracking-tight text-text sm:text-4xl">
              One screen, real numbers.
            </h2>
            <p className="mt-4 leading-7 text-text/70">
              Every campaign has a results page. No spreadsheets, no screenshots
              over WhatsApp.
            </p>
          </div>
          <div className="rounded-3xl border border-primary/10 bg-white p-5 shadow-[0_18px_56px_-38px_rgba(27,43,43,0.4)] sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-primary/10 pb-5">
              <div>
                <p className="text-sm text-text/55">Campaign results</p>
                <h3 className="mt-1 font-heading text-xl font-bold text-text">
                  Nia’s weekend brunch
                </h3>
              </div>
              <span className="rounded-full bg-highlight/40 px-3 py-1.5 text-xs font-semibold text-text">
                Example
              </span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["34", "Link clicks"],
                ["12", "Passes scanned"],
                ["8", "Codes used"],
                ["KSh 24k", "Est. sales"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl bg-background p-3 sm:p-4">
                  <p className="font-heading text-xl font-bold text-primary sm:text-2xl">
                    {value}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-text/60">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-primary/10 pt-4 text-sm">
              <span className="text-text/60">Campaign spend</span>
              <span className="font-semibold text-text">KSh 5,000</span>
            </div>
            <p className="mt-3 text-xs text-text/50">
              Example figures for illustration only.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading
            eyebrow="Who it’s for"
            title="Made for local shops and local creators."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-primary/10 bg-white p-7 sm:p-9">
              <span className="inline-flex rounded-full bg-highlight/35 px-3 py-1.5 text-xs font-bold text-text">
                Local businesses
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-text">
                Good places, right around the corner.
              </h3>
              <p className="mt-3 leading-7 text-text/70">
                Salons, restaurants and cafes, boutiques, fitness studios, and
                cosmetics and wig shops.
              </p>
            </article>
            <article className="rounded-3xl border border-primary/10 bg-white p-7 sm:p-9">
              <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                Local creators
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-text">
                Smaller followings, closer communities.
              </h3>
              <p className="mt-3 leading-7 text-text/70">
                Nano- and micro-influencers with an engaged audience in their
                own neighbourhoods and cities.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading
            eyebrow="Fair and trustworthy"
            title="Built so both sides can trust the numbers."
          >
            The results should be clear to the business and the creator.
          </SectionHeading>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-primary/15 bg-white p-6 sm:p-7">
              <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                At launch
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-text">
                One creator, one set of links and codes.
              </h3>
              <p className="mt-2 text-sm leading-6 text-text/70">
                Every code, link, and pass is unique to one creator, so results
                are counted, not claimed.
              </p>
            </article>
            <article className="rounded-2xl border border-primary/10 bg-background p-6 sm:p-7">
              <span className="inline-flex rounded-full bg-highlight/45 px-3 py-1.5 text-xs font-bold text-text">
                Coming soon
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-text">
                More ways to build confidence.
              </h3>
              <p className="mt-2 text-sm leading-6 text-text/70">
                Audience checks, reliability ratings, and reviews are planned
                for a later release.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-28">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading eyebrow="FAQ" title="Good questions, clear answers." />
          <div className="mt-9 divide-y divide-primary/10 border-y border-primary/10">
            {[
              [
                "How do you know a customer came from a post?",
                "Each creator has their own code, link, and pass. When a customer uses one, we record it.",
              ],
              [
                "Do I need special equipment in my shop?",
                "No. A phone is enough to scan a pass or check a code.",
              ],
              [
                "How do creators get paid?",
                "The business and creator agree on pay and pay each other directly. KreatorLab doesn’t hold the money. A payment record is planned for later.",
              ],
              [
                "Who can join?",
                "Local businesses, and creators with smaller local audiences.",
              ],
              [
                "Which social platforms work?",
                "Any. The tracking uses codes and links, not the platform.",
              ],
              [
                "What does it cost?",
                "Pilot pricing hasn’t been set yet. We’ll share the terms before you decide whether to take part.",
              ],
              [
                "When does it launch?",
                "We’ll start with a small pilot group, then open it up to more businesses and creators.",
              ],
            ].map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-heading text-base font-semibold text-text marker:hidden">
                  {question}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/5 text-primary transition group-open:rotate-45">
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
                      <path
                        d="M10 4v12M4 10h12"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </summary>
                <p className="max-w-3xl pt-3 pr-8 text-sm leading-6 text-text/70">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="join" className="scroll-mt-28 bg-primary px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div className="text-white">
            <p className="text-xs font-bold tracking-[0.18em] text-highlight uppercase">
              Be part of the pilot
            </p>
            <h2 className="mt-4 max-w-xl font-heading text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              Join the KreatorLab pilot.
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-white/70">
              Be one of the first local businesses and creators to try it, and
              help shape what we build.
            </p>
            <div className="mt-7 flex items-center gap-3 text-sm text-white/75">
              <span className="grid size-9 place-items-center rounded-full bg-white/10">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
                  <path
                    d="M5 10.25 8.25 13.5 15 6.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              We’ll share pilot terms before you commit.
            </div>
          </div>
          <form
            className="rounded-3xl bg-white p-6 shadow-xl sm:p-9"
            onSubmit={handleSubmit}
          >
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-text">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="mt-2 min-h-12 w-full rounded-xl border border-primary/15 bg-background px-4 text-sm text-text outline-none transition placeholder:text-text/40 focus:border-primary focus:ring-2 focus:ring-primary/10"
                placeholder="e.g. Amina"
              />
            </div>
            <div className="mt-5">
              <label htmlFor="email" className="text-sm font-semibold text-text">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2 min-h-12 w-full rounded-xl border border-primary/15 bg-background px-4 text-sm text-text outline-none transition placeholder:text-text/40 focus:border-primary focus:ring-2 focus:ring-primary/10"
                placeholder="you@example.com"
              />
            </div>
            <fieldset className="mt-5">
              <legend className="text-sm font-semibold text-text">I am a</legend>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {(["business", "creator"] as const).map((option) => (
                  <label
                    key={option}
                    className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border px-4 text-sm font-medium capitalize transition ${
                      role === option
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-primary/15 bg-white text-text/70 hover:border-primary/35"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={option}
                      checked={role === option}
                      onChange={() => selectRole(option)}
                      className="size-4 accent-primary"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-5">
              <label
                htmlFor="extra"
                className="text-sm font-semibold text-text"
              >
                Business name or social handle{" "}
                <span className="font-normal text-text/50">(optional)</span>
              </label>
              <input
                id="extra"
                name="extra"
                type="text"
                className="mt-2 min-h-12 w-full rounded-xl border border-primary/15 bg-background px-4 text-sm text-text outline-none transition placeholder:text-text/40 focus:border-primary focus:ring-2 focus:ring-primary/10"
                placeholder="Your business or @handle"
              />
            </div>
            <p className="mt-4 text-xs leading-5 text-text/55">
              We’ll only use your email to contact you about KreatorLab. This
              preview form does not send or store your details.
            </p>
            <button type="submit" className={`${buttonClass} mt-5 w-full`}>
              Join the pilot <ArrowRight />
            </button>
            {formNotice && (
              <p
                role="status"
                className="mt-4 rounded-xl bg-highlight/25 px-4 py-3 text-sm leading-6 text-text"
              >
                {formNotice}
              </p>
            )}
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
