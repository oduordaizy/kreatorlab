import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 sm:px-10 lg:px-12">
      <header className="flex items-center justify-between border-b border-primary/10 pb-5">
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-tight text-primary"
        >
          KreatorLab
        </Link>
        <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          Nairobi, Kenya
        </span>
      </header>

      <section className="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-2 text-sm font-medium text-primary">
            <span className="size-2 rounded-full bg-accent" />
            Made for local collaboration
          </p>
          <h1 className="max-w-2xl text-5xl leading-[1.08] font-bold tracking-tight text-text sm:text-6xl">
            Good people.
            <br />
            <span className="text-primary">Great partnerships.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-text/75">
            KreatorLab brings Nairobi businesses and local creators together to
            make collaborations simpler, more rewarding, and easier to measure.
          </p>
          <a
            href="#how-it-works"
            className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-semibold text-white transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Discover how it works
          </a>
        </div>

        <aside
          aria-label="KreatorLab platform highlights"
          className="relative overflow-hidden rounded-3xl bg-primary p-8 text-white sm:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-10 size-48 rounded-full bg-highlight"
          />
          <div
            aria-hidden="true"
            className="absolute right-24 -bottom-24 size-56 rounded-full bg-accent"
          />
          <div className="relative">
            <p className="text-sm font-semibold tracking-wide text-white/75">
              LOCAL IMPACT, REAL RESULTS
            </p>
            <h2 className="mt-4 max-w-sm font-heading text-3xl leading-tight font-bold">
              Turn community into momentum.
            </h2>
            <div className="mt-12 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                <p className="font-heading text-2xl font-bold">01</p>
                <p className="mt-2 text-sm text-white/75">Find your people</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                <p className="font-heading text-2xl font-bold">02</p>
                <p className="mt-2 text-sm text-white/75">Grow together</p>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section
        id="how-it-works"
        className="grid gap-6 border-t border-primary/10 py-8 sm:grid-cols-2"
      >
        <div>
          <h2 className="font-heading text-xl font-bold text-primary">
            For local businesses
          </h2>
          <p className="mt-2 text-text/75">
            Launch campaigns and connect with creators who know your community.
          </p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-primary">
            For local creators
          </h2>
          <p className="mt-2 text-text/75">
            Find nearby collaborations that fit your voice and your audience.
          </p>
        </div>
      </section>
    </main>
  );
}
