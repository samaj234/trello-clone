import { Inbox, Calendar, Zap, Puzzle, LayoutTemplate, Plug } from "lucide-react";

const FEATURES = [
  {
    icon: Inbox,
    title: "Inbox",
    desc: "Capture every vital detail from emails, chat, and more directly into your Trello Inbox.",
  },
  {
    icon: Calendar,
    title: "Planner",
    desc: "Sync your calendar and allocate focused time slots to boost productivity.",
  },
  {
    icon: Zap,
    title: "Automation",
    desc: "Automate repetitive tasks and workflows so your team can focus on the work that matters.",
  },
  {
    icon: Puzzle,
    title: "Power-Ups",
    desc: "Power up your team by linking their favorite tools directly into Trello.",
  },
  {
    icon: LayoutTemplate,
    title: "Templates",
    desc: "Give your team a blueprint for success with ready-made templates for any workflow.",
  },
  {
    icon: Plug,
    title: "Integrations",
    desc: "Find the apps your team already uses, or discover new ways to get work done.",
  },
];

export default function Features() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-3xl font-bold text-[#172b4d]">
          Explore the features that help your team succeed
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-black/5 p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#e9f2ff] text-[#0c66e4]">
                <Icon size={20} />
              </div>
              <h3 className="mb-1.5 font-semibold text-[#172b4d]">{title}</h3>
              <p className="text-sm text-[#44546f]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}