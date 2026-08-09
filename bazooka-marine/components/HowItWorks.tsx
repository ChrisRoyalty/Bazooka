import type { ReactNode } from "react";

type Action = {
  title: string;
  icon: ReactNode;
  description: string;
};

const actions: Action[] = [
  {
    title: "List",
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
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 2.5v3M16 2.5v3M8 11h8M8 15h8M8 19h5" />
      </svg>
    ),
    description:
      "Put your equipment in front of operators across oil, marine and construction. A listing takes minutes — the market stays open.",
  },
  {
    title: "Rent",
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
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    description:
      "Turn idle assets into income. Vendors rent tools by the day, the week or the job — equipment keeps earning even when you are not on site.",
  },
  {
    title: "Lease",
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
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
    description:
      "Match long-cycle projects with the right machines through structured, contract-backed leases built for extended operations.",
  },
  {
    title: "Buy",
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
        <path d="M20.6 13.4 12 22 2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z" />
        <circle cx="7" cy="7" r="1.4" />
      </svg>
    ),
    description:
      "Source ready-to-work equipment directly from vendors. No queues, no brokers — just the machine you need, ready to mobilise.",
  },
  {
    title: "Sell",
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
        <path d="M21 12V3h-9" />
        <path d="M21 3 10 14" />
        <path d="M15 21H3V9" />
      </svg>
    ),
    description:
      "Turn surplus assets into working capital. Sell outright to buyers who need exactly what you have outgrown.",
  },
  {
    title: "Hire",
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
        <path d="M2 18h20" />
        <path d="M4 18V9a8 8 0 0 1 16 0v9" />
        <path d="M9 18a3 3 0 0 1 6 0" />
      </svg>
    ),
    description:
      "Bring in service professionals — operators, rig hands, marine crew, welders, fitters — when the job calls for specialist hands.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 bg-ink-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-sea-400">
          How it works
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display max-w-2xl text-4xl font-black uppercase leading-none tracking-tight text-steel-100 md:text-6xl">
            One platform. Every way to move equipment.
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-steel-400">
            Whether you run a yard full of iron or a project with a deadline,
            Bazooka Marine puts the transaction in your hands.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-sea-500/15 bg-sea-500/15 sm:grid-cols-2 lg:grid-cols-3">
          {actions.map((action) => (
            <article
              key={action.title}
              className="group bg-ink-950 p-8 transition-colors hover:bg-ink-900"
            >
              <div className="flex h-12 w-12 items-center justify-center border border-sea-500/30 text-sea-400 transition-colors group-hover:bg-sea-500 group-hover:text-ink-950">
                {action.icon}
              </div>
              <h3 className="font-display mt-6 text-3xl font-black uppercase tracking-tight text-steel-100">
                {action.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-400">
                {action.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
