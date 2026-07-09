import { useState, useRef } from "react";
import { Plus, X, MoreHorizontal, Trash2 } from "lucide-react";
import CardView from "./CardView.jsx";

export default function ListView({
  list,
  onAddCard,
  onOpenCard,
  onDeleteList,
  onRenameList,
  onCardDrop,
  onCardDragOver,
  dragCardInfo,
  setDragCardInfo,
  onListDragStart,
  onListDragOver,
  onListDrop,
  isListDragging,
}) {
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(list.title);
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef(null);

  const submitAdd = () => {
    if (newTitle.trim()) {
      onAddCard(list.id, newTitle.trim());
      setNewTitle("");
      inputRef.current?.focus();
    } else {
      setAdding(false);
    }
  };

  const submitTitle = () => {
    onRenameList(list.id, titleDraft.trim() || list.title);
    setEditingTitle(false);
  };

  return (
    <div
      draggable
      onDragStart={(e) => onListDragStart(e, list.id)}
      onDragOver={(e) => onListDragOver(e, list.id)}
      onDrop={(e) => onListDrop(e, list.id)}
      className={`flex max-h-full w-[272px] flex-shrink-0 flex-col rounded-xl bg-[#f1f2f4] p-2 ${
        isListDragging ? "opacity-40" : ""
      }`}
    >
      <div className="mb-1 flex items-center justify-between px-1 pt-1">
        {editingTitle ? (
          <input
            autoFocus
            value={titleDraft}
            onChange={(e) => setTitleDraft(e.target.value)}
            onBlur={submitTitle}
            onKeyDown={(e) => e.key === "Enter" && submitTitle()}
            className="w-full rounded bg-white px-2 py-1 text-sm font-semibold text-[#172b4d] outline-none ring-2 ring-[#579dff]"
          />
        ) : (
          <h3
            onClick={() => setEditingTitle(true)}
            className="cursor-pointer rounded px-2 py-1 text-sm font-semibold text-[#172b4d] hover:bg-[#091e420f]"
          >
            {list.title}
          </h3>
        )}
        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="List options"
            className="rounded p-1 text-[#44546f] hover:bg-[#091e420f]"
          >
            <MoreHorizontal size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 z-10 mt-1 w-40 rounded-md bg-white p-1 shadow-xl ring-1 ring-black/10">
              <button
                onClick={() => {
                  onDeleteList(list.id);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-[#172b4d] hover:bg-[#091e420f]"
              >
                <Trash2 size={14} /> Delete list
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          onCardDragOver(list.id);
        }}
        onDrop={(e) => onCardDrop(e, list.id)}
        className="min-h-[6px] flex-1 overflow-y-auto px-1"
      >
        {list.cards.map((card) => (
          <CardView
            key={card.id}
            card={card}
            dragging={dragCardInfo?.cardId === card.id}
            onOpen={() => onOpenCard(list.id, card.id)}
            onDragStart={(e) => {
              e.dataTransfer.effectAllowed = "move";
              setDragCardInfo({ cardId: card.id, fromListId: list.id });
            }}
            onDragEnd={() => setDragCardInfo(null)}
          />
        ))}
      </div>

      {adding ? (
        <div className="px-1 pt-1">
          <textarea
            ref={inputRef}
            autoFocus
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitAdd();
              }
              if (e.key === "Escape") setAdding(false);
            }}
            placeholder="Enter a title for this card..."
            rows={2}
            className="w-full resize-none rounded-md p-2 text-sm text-[#172b4d] shadow ring-2 ring-[#579dff] focus:outline-none"
          />
          <div className="mt-2 flex items-center gap-2">
            <button
              onClick={submitAdd}
              className="rounded bg-[#579dff] px-3 py-1.5 text-sm font-semibold text-[#1d2125] hover:bg-[#85b8ff]"
            >
              Add card
            </button>
           <button
              onClick={() => setAdding(false)}
              aria-label="Cancel adding card"
              className="rounded p-1.5 text-[#44546f] hover:bg-[#091e420f]"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="mx-1 mt-1 flex items-center gap-1 rounded-md px-2 py-1.5 text-sm font-medium text-[#44546f] hover:bg-[#091e420f]"
        >
          <Plus size={16} /> Add a card
        </button>
      )}
    </div>
  );
}