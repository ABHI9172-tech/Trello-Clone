import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";
import CreateBoardModal from "../components/CreateBoardModal";
import { BoardContext } from "../context/BoardContext";
import { ThemeContext } from "../context/ThemeContext";

export default function Dashboard() {
  const { boards, fetchBoards } = useContext(BoardContext);
  const { dark } = useContext(ThemeContext);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const createBoard = async (title) => {
    if (!title) return;

    try {
      await API.post("/boards", { title });
      toast.success("Board created");
      fetchBoards();
    } catch {
      toast.error("Failed to create board");
    }
  };

  return (
    <div
      className={`min-h-screen ${
        dark
          ? "bg-[#0b0b0c] text-white"
          : "bg-[#f5f5f7] text-[#1a1a1a]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* 🔥 SECTION 1: YOUR BOARDS */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            Your Boards
          </h2>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition shadow-sm"
          >
            + New Board
          </button>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mb-14">

          {/* CREATE CARD */}
          <div
            onClick={() => setIsModalOpen(true)}
            className={`cursor-pointer rounded-2xl p-6 flex flex-col justify-between border transition-all duration-300 hover:scale-[1.03]
            ${
              dark
                ? "bg-[#111111] border-white/10 hover:bg-[#1a1a1a]"
                : "bg-white border-black/10 shadow-sm hover:shadow-md"
            }`}
          >
            <div className="text-sm opacity-60">
              Create something new
            </div>

            <div className="mt-6 text-red-500 font-semibold text-lg">
              + New Board
            </div>
          </div>

          {/* BOARDS */}
          {boards.map((board) => (
            <div
              key={board._id}
              onClick={() => navigate(`/board/${board._id}`)}
              className={`cursor-pointer rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.03]
              ${
                dark
                  ? "bg-[#111111] border-white/10 hover:bg-[#1a1a1a]"
                  : "bg-white border-black/10 shadow-sm hover:shadow-md"
              }`}
            >
              <h3 className="font-medium text-lg">
                {board.title}
              </h3>

              <p className="text-xs opacity-50 mt-2">
                Open board →
              </p>

              <div className="mt-6 text-[10px] opacity-40">
                Last updated recently
              </div>
            </div>
          ))}

        </div>

        {/* 🔥 SECTION 2: QUICK ACCESS / RECENT */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">
            Quick Access
          </h3>

          <div className="flex gap-4 overflow-x-auto pb-2">

            {boards.slice(0, 6).map((board) => (
              <div
                key={board._id}
                onClick={() => navigate(`/board/${board._id}`)}
                className={`min-w-[180px] cursor-pointer rounded-xl px-4 py-3 border text-sm transition
                ${
                  dark
                    ? "bg-[#111111] border-white/10 hover:bg-[#1a1a1a]"
                    : "bg-white border-black/10 shadow-sm hover:shadow-md"
                }`}
              >
                {board.title}
              </div>
            ))}

          </div>
        </div>

      </div>

      {/* MODAL */}
      <CreateBoardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={createBoard}
      />
    </div>
  );
}