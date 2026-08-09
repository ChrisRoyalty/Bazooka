import Image from "next/image";

const nav = [
  { href: "#how", label: "How it works" },
  { href: "#marketplace", label: "Marketplace" },
  { href: "#equipment", label: "Equipment" },
  { href: "#why", label: "Why Bazooka" },
  { href: "#contact", label: "Contact" },
];

const actions = ["List", "Rent", "Lease", "Buy", "Sell", "Hire"];

export default function Footer() {
  return (
    <footer className="border-t border-sea-500/15 bg-ink-950">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Image
            src="/logo.png"
            alt="Bazooka Marine International logo"
            width={360}
            height={113}
            className="h-10 w-auto"
          />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-steel-400">
            The multi-vendor marketplace for oilfield, marine and heavy
            equipment — where vendors list, rent, lease, buy and sell, and
            companies hire service professionals.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-sea-400">
            Explore
          </p>
          <ul className="mt-5 space-y-3">
            {nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-steel-300 transition-colors hover:text-sea-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-sea-400">
            Marketplace
          </p>
          <ul className="mt-5 space-y-3">
            {actions.map((action) => (
              <li key={action}>
                <a
                  href="#contact"
                  className="text-sm text-steel-300 transition-colors hover:text-sea-400"
                >
                  {action} equipment
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-sea-500/15">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-6 text-xs text-steel-500 sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} Bazooka Marine International. All
            rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <a
              href="tel:+2348026262211"
              className="transition-colors hover:text-sea-400"
            >
              +234 80 26 26 22 11
            </a>
            <a
              href="mailto:info@bazookamarine.com"
              className="transition-colors hover:text-sea-400"
            >
              info@bazookamarine.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
