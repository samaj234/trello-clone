import { Plus } from "lucide-react";
import { BOARD_BACKGROUNDS } from "../data/seedData.js";

export default function Sidebar({ boards, activeId, onSelect, onCreate, collapsed }) {
  if (collapsed) return null;
  return (
    <div className="flex w-[260px] flex-shrink-0 flex-col border-r border-black/10 bg-[#f7f8f9] p-3">
      <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-[#626f86]">
        Your boards
      </p>
      <div className="flex flex-col gap-1">
        {boards.map((b) => {
          const bg = BOARD_BACKGROUNDS.find((x) => x.id === b.bg)?.css;
          return (
            <button
              key={b.id}
              onClick={() => onSelect(b.id)}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium ${
                b.id === activeId ? "bg-[#dcdfe4] text-[#172b4d]" : "text-[#44546f] hover:bg-[#091e420f]"
              }`}
            >
              <span className="h-5 w-8 flex-shrink-0 rounded" style={{ background: bg }} />
              <span className="truncate">{b.title}</span>
            </button>
          );
        })}
      </div>
      <button
        onClick={onCreate}
        className="mt-3 flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium text-[#44546f] hover:bg-[#091e420f]"
      >
        <Plus size={16} /> Create new board
      </button>
    </div>
  );
}