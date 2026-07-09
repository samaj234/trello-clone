const STATS = [
  { pct: "75%", desc: "of organizations report seeing value from Trello within 30 days." },
  { pct: "81%", desc: "of customers chose Trello for how easy it is to use." },
  { pct: "74%", desc: "of customers say Trello improved communication across their team." },
];

export default function Testimonials() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.pct} className="text-center">
              <p className="mb-2 text-4xl font-extrabold text-[#0c66e4]">{s.pct}</p>
              <p className="text-sm text-[#44546f]">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
          {["Visa", "Coinbase", "John Deere", "Zoom", "Grand Hyatt", "Fender"].map((brand) => (
            <span key={brand} className="text-sm font-semibold tracking-wide text-[#44546f]">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}