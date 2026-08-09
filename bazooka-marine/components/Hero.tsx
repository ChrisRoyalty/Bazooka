import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="blueprint-grid relative overflow-hidden bg-ink-950"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-sea-400">
            Oilfield · Marine · Heavy Equipment
          </p>

          <h1 className="font-display mt-6 text-[clamp(4rem,13vw,11rem)] font-black uppercase leading-[0.82] tracking-tight text-steel-100">
            Bazooka
          </h1>

          <p className="font-display mt-4 text-base font-semibold uppercase tracking-[0.5em] text-sea-400 sm:text-lg">
            Marine International
          </p>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-steel-300">
            The multi-vendor marketplace where equipment vendors list, rent,
            lease, buy and sell — and companies hire the certified service
            professionals who run it.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="font-display inline-flex items-center justify-center bg-sea-500 px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink-950 transition-colors hover:bg-sea-400"
            >
              List your equipment
            </a>
            <a
              href="#marketplace"
              className="font-display inline-flex items-center justify-center border border-sea-500/40 px-8 py-4 text-sm font-bold uppercase tracking-widest text-sea-400 transition-colors hover:border-sea-400 hover:text-sea-300"
            >
              Explore the marketplace
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="spec-frame relative">
            <Image
              src="/image2.jpg"
              alt="Blue oilfield and marine equipment available through Bazooka Marine International"
              width={360}
              height={540}
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="h-auto w-full object-cover"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent px-6 pb-5 pt-16">
              <p className="font-display text-xl font-black uppercase leading-none tracking-tight text-steel-100">
                The market is
                <span className="block text-sea-400">open for business</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px border-t border-sea-500/15 px-5 py-10 sm:grid-cols-4 sm:px-8">
        {["List", "Rent", "Lease", "Buy & Sell"].map((item, i) => (
          <div
            key={item}
            className="flex items-center gap-3 py-2 sm:justify-center sm:border-l sm:border-sea-500/15 sm:first:border-l-0"
          >
            <span className="font-display text-xs font-bold uppercase tracking-widest text-sea-500/70">
              0{i + 1}
            </span>
            <span className="font-display text-lg font-bold uppercase tracking-wider text-steel-300">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
