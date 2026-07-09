import { useState } from "react";
import { Plus, X, Star } from "lucide-react";
import ListView from "./ListView.jsx";
import CardModal from "./CardModal.jsx";
import { BOARD_BACKGROUNDS, makeCard, makeList } from "../data/seedData.js";

export default function BoardView({ board, updateBoard }) {
  const [openCard, setOpenCard] = useState(null); // {listId, cardId}
  const [dragCardInfo, setDragCardInfo] = useState(null);
 
  const [dragListId, setDragListId] = useState(null);
  const [addingList, setAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");
  const [bgPickerOpen, setBgPickerOpen] = useState(false);

  const setLists = (lists) => updateBoard({ ...board, lists });

  const addCard = (listId, title) => {
    setLists(
      board.lists.map((l) =>
        l.id === listId ? { ...l, cards: [...l.cards, makeCard(title)] } : l
      )
    );
  };

  const deleteList = (listId) => {
    setLists(board.lists.filter((l) => l.id !== listId));
  };

  const renameList = (listId, title) => {
    setLists(board.lists.map((l) => (l.id === listId ? { ...l, title } : l)));
  };

  const saveCard = (listId, updatedCard) => {
    setLists(
      board.lists.map((l) =>
        l.id === listId
          ? { ...l, cards: l.cards.map((c) => (c.id === updatedCard.id ? updatedCard : c)) }
          : l
      )
    );
  };

  const deleteCard = (listId, cardId) => {
    setLists(
      board.lists.map((l) =>
        l.id === listId ? { ...l, cards: l.cards.filter((c) => c.id !== cardId) } : l
      )
    );
  };

  const handleCardDrop = (e, targetListId) => {
    e.preventDefault();
    if (!dragCardInfo) return;
    const { cardId, fromListId } = dragCardInfo;
    if (fromListId === targetListId) {
      setDragCardInfo(null);
      
      return;
    }
    let movedCard = null;
    const lists = board.lists.map((l) => {
      if (l.id === fromListId) {
        movedCard = l.cards.find((c) => c.id === cardId);
        return { ...l, cards: l.cards.filter((c) => c.id !== cardId) };
      }
      return l;
    });
    const finalLists = lists.map((l) =>
      l.id === targetListId && movedCard ? { ...l, cards: [...l.cards, movedCard] } : l
    );
    setLists(finalLists);
    setDragCardInfo(null);
   
  };

  const handleListDragStart = (e, listId) => {
    e.dataTransfer.effectAllowed = "move";
    setDragListId(listId);
  };

  const handleListDragOver = (e) => {
    e.preventDefault();
  };

  const handleListDrop = (e, targetListId) => {
    e.preventDefault();
    if (!dragListId || dragListId === targetListId) {
      setDragListId(null);
      return;
    }
    const lists = [...board.lists];
    const fromIdx = lists.findIndex((l) => l.id === dragListId);
    const toIdx = lists.findIndex((l) => l.id === targetListId);
    const [moved] = lists.splice(fromIdx, 1);
    lists.splice(toIdx, 0, moved);
    setLists(lists);
    setDragListId(null);
  };

  const submitNewList = () => {
    if (newListTitle.trim()) {
      setLists([...board.lists, makeList(newListTitle.trim(), [])]);
      setNewListTitle("");
    }
    setAddingList(false);
  };

  const activeCard =
    openCard &&
    board.lists.find((l) => l.id === openCard.listId)?.cards.find((c) => c.id === openCard.cardId);
  const activeListTitle =
    openCard && board.lists.find((l) => l.id === openCard.listId)?.title;

  const bg = BOARD_BACKGROUNDS.find((b) => b.id === board.bg)?.css;

  return (
    <div className="flex h-full flex-col" style={{ background: bg }}>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-white drop-shadow-sm">{board.title}</h2>
          <button
            onClick={() => updateBoard({ ...board, starred: !board.starred })}
            aria-label={board.starred ? "Remove from starred boards" : "Add to starred boards"}
            className="rounded p-1 text-white/80 hover:bg-white/20"
          >
            <Star size={18} fill={board.starred ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="relative">
          <button
            onClick={() => setBgPickerOpen((o) => !o)}
            className="rounded bg-white/25 px-2 py-1 text-xs font-medium text-white hover:bg-white/35"
          >
            Change background
          </button>
          {bgPickerOpen && (
            <div className="absolute right-0 z-10 mt-1 grid grid-cols-3 gap-2 rounded-md bg-white p-3 shadow-xl">
              {BOARD_BACKGROUNDS.map((b) => (
                <button
                  key={b.id}
                  onClick={() => {
                    updateBoard({ ...board, bg: b.id });
                    setBgPickerOpen(false);
                  }}
                  className="h-10 w-14 rounded ring-2 ring-transparent hover:ring-[#579dff]"
                  style={{ background: b.css }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 gap-3 overflow-x-auto px-4 pb-4">
        {board.lists.map((list) => (
          <ListView
            key={list.id}
            list={list}
            onAddCard={addCard}
            onOpenCard={(listId, cardId) => setOpenCard({ listId, cardId })}
            onDeleteList={deleteList}
            onRenameList={renameList}
            onCardDrop={handleCardDrop}
            
            dragCardInfo={dragCardInfo}
            setDragCardInfo={setDragCardInfo}
            onListDragStart={handleListDragStart}
            onListDragOver={handleListDragOver}
            onListDrop={handleListDrop}
            isListDragging={dragListId === list.id}
          />
        ))}

        <div className="w-[272px] flex-shrink-0">
          {addingList ? (
            <div className="rounded-xl bg-[#f1f2f4] p-2">
              <input
                autoFocus
                value={newListTitle}
                onChange={(e) => setNewListTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitNewList();
                  if (e.key === "Escape") setAddingList(false);
                }}
                placeholder="Enter list title..."
                className="w-full rounded-md p-2 text-sm text-[#172b4d] shadow ring-2 ring-[#579dff] focus:outline-none"
              />
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={submitNewList}
                  className="rounded bg-[#579dff] px-3 py-1.5 text-sm font-semibold text-[#1d2125] hover:bg-[#85b8ff]"
                >
                  Add list
                </button>
                <button
                  onClick={() => setAddingList(false)}
                  aria-label="Cancel adding list"
                  className="rounded p-1.5 text-[#44546f] hover:bg-black/10"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setAddingList(true)}
              className="flex w-full items-center gap-2 rounded-xl bg-white/30 px-3 py-2.5 text-sm font-medium text-white hover:bg-white/40"
            >
              <Plus size={16} /> Add another list
            </button>
          )}
        </div>
      </div>

      {activeCard && (
        <CardModal
          card={activeCard}
          listTitle={activeListTitle}
          onClose={() => setOpenCard(null)}
          onSave={(updated) => saveCard(openCard.listId, updated)}
          onDelete={(cardId) => deleteCard(openCard.listId, cardId)}
        />
      )}
    </div>
  );
}