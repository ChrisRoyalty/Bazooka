const phone = "+234 80 26 26 22 11";
const phoneHref = "tel:+2348026262211";
const email = "info@bazookamarine.com";
const emailHref = "mailto:info@bazookamarine.com";

export default function Contact() {
  return (
    <section
      id="contact"
      className="blueprint-grid scroll-mt-24 bg-ink-950 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-sea-400">
              Get on the market
            </p>
            <h2 className="font-display mt-4 text-4xl font-black uppercase leading-[0.9] tracking-tight text-steel-100 md:text-6xl">
              Put your equipment
              <span className="block text-sea-400">to work.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-steel-300">
              Talk to the Bazooka Marine team about listing assets, sourcing
              equipment or hiring professionals for your next project.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <a
              href={phoneHref}
              className="group flex items-center gap-6 border border-sea-500/20 bg-ink-900 p-6 transition-colors hover:border-sea-500/50 md:p-8"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-sea-500 text-ink-950 transition-colors group-hover:bg-sea-400">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2Z" />
                </svg>
              </span>
              <span>
                <span className="font-display block text-xs font-bold uppercase tracking-[0.3em] text-steel-500">
                  Call the team
                </span>
                <span className="font-display mt-1 block text-2xl font-bold tracking-wide text-steel-100 md:text-3xl">
                  {phone}
                </span>
              </span>
            </a>

            <a
              href={emailHref}
              className="group flex items-center gap-6 border border-sea-500/20 bg-ink-900 p-6 transition-colors hover:border-sea-500/50 md:p-8"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-sea-500 text-ink-950 transition-colors group-hover:bg-sea-400">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="font-display block text-xs font-bold uppercase tracking-[0.3em] text-steel-500">
                  Send an email
                </span>
                <span className="mt-1 block break-all text-xl font-semibold text-steel-100 md:text-2xl">
                  {email}
                </span>
              </span>
            </a>

            <p className="text-sm text-steel-500">
              Direct lines — phone and email. For equipment listings, mention
              the asset type and condition so the team can respond faster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
