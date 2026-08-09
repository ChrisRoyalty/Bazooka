const vendorPoints = [
  "Reach operators across oil & gas, marine and construction",
  "Set your own price, terms and duration on every asset",
  "List, rent, lease or sell from a single account",
  "Real enquiries routed directly to you",
];

const companyPoints = [
  "One marketplace for every trade and discipline",
  "Compare equipment and professionals side by side",
  "Hire service professionals for short or long engagements",
  "Direct contact — no middlemen, no hidden markup",
];

export default function Marketplace() {
  return (
    <section
      id="marketplace"
      className="scroll-mt-24 bg-steel-100 py-24 text-ink-950 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-sea-700">
          Two sides, one market
        </p>
        <h2 className="font-display mt-4 max-w-3xl text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
          Built for the people who move iron.
        </h2>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <article className="border-2 border-ink-950 bg-steel-200/60 p-8 md:p-12">
            <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-sea-700">
              For vendors
            </p>
            <h3 className="font-display mt-4 text-3xl font-black uppercase tracking-tight md:text-4xl">
              You own the iron.
              <span className="block text-sea-600">We bring the operators.</span>
            </h3>
            <ul className="mt-8 space-y-4">
              {vendorPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-base">
                  <svg
                    viewBox="0 0 24 24"
                    className="mt-0.5 h-5 w-5 shrink-0 text-sea-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span className="text-steel-800">{point}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="font-display mt-10 inline-block bg-ink-950 px-8 py-4 text-sm font-bold uppercase tracking-widest text-steel-100 transition-colors hover:bg-sea-600"
            >
              List your equipment
            </a>
          </article>

          <article className="blueprint-grid border-2 border-ink-950 bg-ink-950 p-8 text-steel-100 md:p-12">
            <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-sea-400">
              For companies & professionals
            </p>
            <h3 className="font-display mt-4 text-3xl font-black uppercase tracking-tight md:text-4xl">
              You need the tool on site.
              <span className="block text-sea-400">Now.</span>
            </h3>
            <ul className="mt-8 space-y-4">
              {companyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-base">
                  <svg
                    viewBox="0 0 24 24"
                    className="mt-0.5 h-5 w-5 shrink-0 text-sea-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span className="text-steel-300">{point}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="font-display mt-10 inline-block bg-sea-500 px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink-950 transition-colors hover:bg-sea-400"
            >
              Talk to the team
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
