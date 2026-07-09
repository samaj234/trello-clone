import { LayoutGrid, ChevronDown, Search, Bell, HelpCircle, User } from "lucide-react";

export default function TopNav({ onCreateBoard }) {
  return (
    <div className="flex h-12 flex-shrink-0 items-center justify-between border-b border-black/10 bg-white px-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-[#0c66e4]">
          <LayoutGrid size={22} strokeWidth={2.4} />
          <span className="text-lg font-bold">Trello</span>
        </div>
        <button
        className="flex items-center gap-1 rounded px-2 py-1 text-sm font-medium text-[#44546f] hover:bg-[#091e420f]">
          Workspaces <ChevronDown size={14} />
        </button>
        <button
          onClick={onCreateBoard}
          className="rounded bg-[#0c66e4] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#0055cc]"
        >
          Create
        </button>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded bg-[#f1f2f4] px-2 py-1.5">
          <Search size={15} className="text-[#626f86]" />
          <input
            placeholder="Search"
            className="w-40 bg-transparent text-sm text-[#172b4d] outline-none placeholder:text-[#7a869a]"
          />
        </div>
        <HelpCircle size={18} className="text-[#44546f]" />
        <Bell size={18} className="text-[#44546f]" />
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0c66e4] text-xs font-bold text-white">
          <User size={15} />
        </div>
      </div>
    </div>
  );
}