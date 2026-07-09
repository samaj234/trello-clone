import { useState } from "react";
import { X, Calendar, Trash2, AlignLeft, Tag, Check } from "lucide-react";
import { LABEL_COLORS } from "../data/seedData.js";

export default function CardModal({ card, listTitle, onClose, onSave, onDelete }) {
  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description);
  const [labels, setLabels] = useState(card.labels);
  const [due, setDue] = useState(card.due);
  const [labelPickerOpen, setLabelPickerOpen] = useState(false);

  const toggleLabel = (id) => {
    setLabels((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  };

  const save = () => {
    onSave({ ...card, title: title.trim() || card.title, description, labels, due });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-6"
      onClick={onClose}
    >
      <div
        className="mt-10 w-full max-w-2xl rounded-xl bg-[#282e33] text-[#b6c2cf] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between px-5 pt-5">
          <div className="flex-1">
            <p className="mb-1 text-xs text-[#8c9bab]">
              in list <span className="underline">{listTitle}</span>
            </p>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded bg-transparent text-lg font-semibold text-[#e6edf3] outline-none focus:bg-[#22272b] focus:px-2 focus:py-1"
            />
          </div>
          <button onClick={onClose} className="ml-3 rounded p-1 hover:bg-white/10">
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pb-5 pt-3">
          {labels.length > 0 && (
            <div className="mb-3">
              <p className="mb-1 text-xs font-semibold text-[#8c9bab]">Labels</p>
              <div className="flex flex-wrap gap-1">
                {labels.map((id) => {
                  const l = LABEL_COLORS.find((c) => c.id === id);
                  return (
                    <span
                      key={id}
                      className="h-6 rounded px-3 text-xs font-medium text-[#1d2125]"
                      style={{ background: l?.hex }}
                    >
                      &nbsp;
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mb-4 flex flex-wrap gap-2">
            <div className="relative">
              <button
                onClick={() => setLabelPickerOpen((o) => !o)}
                className="flex items-center gap-1 rounded bg-[#3b3f45] px-2 py-1 text-xs font-medium text-[#dcdfe4] hover:bg-[#4a4f56]"
              >
                <Tag size={14} /> Labels
              </button>
              {labelPickerOpen && (
                <div className="absolute z-10 mt-1 w-44 rounded-md bg-[#2c3339] p-2 shadow-xl">
                  {LABEL_COLORS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => toggleLabel(l.id)}
                      className="mb-1 flex w-full items-center justify-between rounded px-2 py-1.5 text-xs text-[#1d2125] hover:opacity-90"
                      style={{ background: l.hex }}
                    >
                      <span className="capitalize">{l.id}</span>
                      {labels.includes(l.id) && <Check size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <label className="flex items-center gap-1 rounded bg-[#3b3f45] px-2 py-1 text-xs font-medium text-[#dcdfe4] hover:bg-[#4a4f56]">
              <Calendar size={14} /> Due date
              <input
                type="date"
                value={due}
                onChange={(e) => setDue(e.target.value)}
                className="ml-1 w-24 bg-transparent text-xs text-[#dcdfe4] outline-none"
              />
            </label>
          </div>

          <div className="mb-4">
            <p className="mb-1 flex items-center gap-2 text-xs font-semibold text-[#8c9bab]">
              <AlignLeft size={14} /> Description
            </p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a more detailed description..."
              rows={4}
              className="w-full resize-none rounded-md bg-[#22272b] p-2 text-sm text-[#dcdfe4] outline-none ring-1 ring-transparent focus:ring-[#579dff]"
            />
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <button
              onClick={save}
              className="rounded bg-[#579dff] px-3 py-1.5 text-sm font-semibold text-[#1d2125] hover:bg-[#85b8ff]"
            >
              Save
            </button>
            <button
            aria-label="Close" 
              onClick={() => {
                onDelete(card.id);
                onClose();
              }}
              className="flex items-center gap-1 rounded bg-[#3b3f45] px-3 py-1.5 text-sm font-medium text-[#f87168] hover:bg-[#4a4f56]"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}