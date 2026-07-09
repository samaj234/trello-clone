import { useState } from "react";
import TopNav from "../components/TopNav.jsx";
import Sidebar from "../components/Sidebar.jsx";
import BoardView from "../components/BoardView.jsx";
import { initialBoards, makeBoard, makeList, BOARD_BACKGROUNDS } from "../data/seedData.js";

export default function BoardPage() {
  const [boards, setBoards] = useState(initialBoards);
  const [activeId, setActiveId] = useState(initialBoards[0].id);

  const activeBoard = boards.find((b) => b.id === activeId);

  const updateBoard = (updated) => {
    setBoards((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
  };

  const createBoard = () => {
    const title = `Untitled Board ${boards.length + 1}`;
    const bg = BOARD_BACKGROUNDS[boards.length % BOARD_BACKGROUNDS.length].id;
    const nb = makeBoard(title, bg, [
      makeList("To Do", []),
      makeList("Doing", []),
      makeList("Done", []),
    ]);
    setBoards((prev) => [...prev, nb]);
    setActiveId(nb.id);
  };

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-white">
      <TopNav onCreateBoard={createBoard} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar boards={boards} activeId={activeId} onSelect={setActiveId} onCreate={createBoard} />
        <div className="flex-1 overflow-hidden">
          {activeBoard ? (
            <BoardView board={activeBoard} updateBoard={updateBoard} />
          ) : (
            <div className="flex h-full items-center justify-center text-[#626f86]">
              No board selected
            </div>
          )}
        </div>
      </div>
    </div>
  );
}