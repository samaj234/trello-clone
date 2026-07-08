import { Check } from "lucide-react";

const PLANS = ["Free", "Standard", "Premium", "Enterprise"];

const ROWS = [
  { feature: "Unlimited cards", included: [true, true, true, true] },
  { feature: "Unlimited boards", included: [false, true, true, true] },
  { feature: "Inbox", included: [true, true, true, true] },
  { feature: "Planner", included: [false, true, true, true] },
  { feature: "Card mirroring", included: [false, true, true, true] },
  { feature: "Built-in automation", included: [true, true, true, true] },
  { feature: "Assignee and due dates", included: [true, true, true, true] },
  { feature: "iOS and Android apps", included: [true, true, true, true] },
  { feature: "Unlimited activity log", included: [true, true, true, true] },
  { feature: "2-factor authentication", included: [true, true, true, true] },
  { feature: "Advanced checklists", included: [false, true, true, true] },
  { feature: "Custom Fields", included: [false, true, true, true] },
  { feature: "AI-powered features", included: [false, false, true, true] },
  { feature: "Calendar, Timeline, Table, Map views", included: [false, false, true, true] },
  { feature: "Unlimited command runs", included: [false, false, true, true] },
  { feature: "Workspace-level templates", included: [false, false, true, true] },
  { feature: "Observers", included: [false, false, true, true] },
  { feature: "Unlimited Workspaces", included: [false, false, false, true] },
  { feature: "Organization-wide permissions", included: [false, false, false, true] },
  { feature: "Free SSO & user provisioning", included: [false, false, false, true] },
];

export default function ComparisonTable() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-2xl font-bold text-[#172b4d]">Compare our plans</h2>
        <div className="overflow-x-auto rounded-lg border border-black/10">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-black/10 bg-[#f7f8f9]">
                <th className="px-4 py-3 text-left font-semibold text-[#172b4d]">
                  Features
                </th>
                {PLANS.map((p) => (
                  <th key={p} className="px-4 py-3 text-center font-semibold text-[#172b4d]">
                    {p}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.feature}
                  className={i % 2 === 0 ? "bg-white" : "bg-[#f7f8f9]/50"}
                >
                  <td className="px-4 py-3 text-[#44546f]">{row.feature}</td>
                  {row.included.map((yes, idx) => (
                    <td key={idx} className="px-4 py-3 text-center">
                      {yes && <Check size={16} className="mx-auto text-[#1f845a]" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}