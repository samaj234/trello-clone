import { AlignLeft, Calendar } from "lucide-react";
import { LABEL_COLORS } from "../data/seedData.js";

export default function CardView({ card, onOpen, onDragStart, onDragEnd, dragging }) {
  const overdue = card.due && new Date(card.due) < new Date(new Date().toDateString());
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onOpen}
      className={`group mb-2 cursor-pointer rounded-lg bg-white p-2.5 shadow-sm ring-1 ring-black/5 hover:ring-2 hover:ring-[#579dff] ${
        dragging ? "opacity-30" : ""
      }`}
    >
      {card.labels.length > 0 && (
        <div className="mb-1.5 flex flex-wrap gap-1">
          {card.labels.map((id) => {
            const l = LABEL_COLORS.find((c) => c.id === id);
            return (
              <span key={id} className="h-2 w-10 rounded-full" style={{ background: l?.hex }} />
            );
          })}
        </div>
      )}
      <p className="text-sm leading-snug text-[#172b4d]">{card.title}</p>
      <div className="mt-1.5 flex items-center gap-2">
        {card.description && <AlignLeft size={13} className="text-[#626f86]" />}
        {card.due && (
          <span
            className={`flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium ${
              overdue ? "bg-[#f87168] text-white" : "bg-[#091e420f] text-[#44546f]"
            }`}
          >
            <Calendar size={11} /> {card.due}
          </span>
        )}
      </div>
    </div>
  );
}