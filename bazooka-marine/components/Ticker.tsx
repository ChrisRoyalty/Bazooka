const items = [
  "Drilling Tools",
  "Marine Deck Equipment",
  "Cranes & Lifting",
  "Generators & Power",
  "Compressors",
  "Pumps & Valves",
  "Welding & Fabrication",
  "Rig Equipment",
  "Vessels & Boats",
  "Service Professionals",
];

export default function Ticker() {
  const track = [...items, ...items];

  return (
    <section
      aria-label="Equipment categories"
      className="ticker-fade overflow-hidden bg-sea-500 py-4"
    >
      <div className="ticker-track">
        {[0, 1].map((half) => (
          <div
            key={half}
            aria-hidden={half === 1}
            className="flex shrink-0 items-center"
          >
            {track.map((item) => (
              <span
                key={`${half}-${item}`}
                className="font-display flex shrink-0 items-center gap-6 pr-6 text-lg font-black uppercase tracking-wider text-ink-950"
              >
                {item}
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
