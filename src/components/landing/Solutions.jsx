const TEAMS = [
  { title: "Marketing teams", desc: "Plan campaigns, launches, and content without losing track of a single deadline." },
  { title: "Product management", desc: "Simplify complex roadmaps and processes with boards built for planning." },
  { title: "Engineering teams", desc: "Ship more code, faster, with a workflow that keeps every sprint visible." },
  { title: "Design teams", desc: "Streamline creative requests and keep feedback rounds moving smoothly." },
  { title: "Startups", desc: "Manage workflows and hit revenue goals without extra overhead." },
  { title: "Remote teams", desc: "Keep everyone connected and aligned, no matter where they're working from." },
];

export default function Solutions() {
  return (
    <section className="bg-[#f7f8f9] px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-3xl font-bold text-[#172b4d]">
          Built for every kind of team
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAMS.map((t) => (
            <div key={t.title} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <h3 className="mb-1.5 font-semibold text-[#172b4d]">{t.title}</h3>
              <p className="text-sm text-[#44546f]">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}