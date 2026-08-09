import Image from "next/image";

const tiles = [
  {
    src: "/image2.jpg",
    label: "The professionals",
    caption: "Operators, rig hands, marine crew and welders — hired direct.",
    tall: true,
  },
  {
    src: "/image4.jpg",
    label: "The market",
    caption: "Equipment moving to where the work is.",
  },
  {
    src: "/image1.jpg",
    label: "On the water",
    caption: "Marine assets listed, rented and leased through the platform.",
  },
  {
    src: "/image3.jpg",
    label: "Heavy iron",
    caption: "The machines that keep projects on schedule.",
  },
];

export default function Gallery() {
  return (
    <section id="equipment" className="scroll-mt-24 bg-ink-900 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-sea-400">
          In the field
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display max-w-2xl text-4xl font-black uppercase leading-none tracking-tight text-steel-100 md:text-6xl">
            Equipment that earns its keep.
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-steel-400">
            From deck hardware to the heavy iron on the pad, Bazooka Marine is
            where idle assets meet active projects.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {tiles.map((tile) => (
            <figure
              key={tile.label}
              className={`group relative overflow-hidden bg-ink-950 ${
                tile.tall
                  ? "h-80 md:row-span-2 md:h-full lg:col-span-4"
                  : tile.label === "The market"
                    ? "h-64 md:h-80 lg:col-span-8"
                    : "h-56 md:h-64 lg:col-span-4"
              }`}
            >
              <Image
                src={tile.src}
                alt={`${tile.label} — equipment on Bazooka Marine International`}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover opacity-80 transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent p-6">
                <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-sea-400">
                  {tile.label}
                </p>
                <p className="font-display mt-2 max-w-xs text-xl font-black uppercase leading-none tracking-tight text-steel-100">
                  {tile.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
