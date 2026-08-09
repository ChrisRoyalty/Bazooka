import type { ReactNode } from "react";

type Benefit = {
  title: string;
  icon: ReactNode;
  description: string;
};

const benefits: Benefit[] = [
  {
    title: "One market, every category",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
    description:
      "Drilling, marine, lifting, power and more — under one roof, in one search, on one account.",
  },
  {
    title: "Direct contact",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
      </svg>
    ),
    description:
      "Talk straight to the vendor or the professional. No queue, no middleman, no runaround.",
  },
  {
    title: "Built for field pace",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
      </svg>
    ),
    description:
      "Listings, enquiries and hires that move at the speed of a job that cannot wait.",
  },
  {
    title: "Your terms, your call",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6h16M4 12h16M4 18h16" />
        <circle cx="9" cy="6" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="15" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="7" cy="18" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    ),
    description:
      "Pricing, duration and hire terms stay with the people who own the asset — and the people who run it.",
  },
];

export default function Why() {
  return (
    <section id="why" className="scroll-mt-24 bg-steel-100 py-24 text-ink-950 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-sea-700">
          Why Bazooka
        </p>
        <h2 className="font-display mt-4 max-w-3xl text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
          A market that moves at field pace.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-600">
          Built for people who measure time in shifts and budgets in uptime.
        </p>

        <div className="mt-16 grid gap-px overflow-hidden border border-ink-950/15 bg-ink-950/15 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="bg-steel-100 p-8 transition-colors hover:bg-steel-200"
            >
              <div className="flex h-12 w-12 items-center justify-center border-2 border-ink-950 text-ink-950">
                {benefit.icon}
              </div>
              <h3 className="font-display mt-6 text-2xl font-black uppercase leading-none tracking-tight">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
