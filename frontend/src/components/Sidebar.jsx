import { useContext, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import CreateBoardModal from "./CreateBoardModal";
import { BoardContext } from "../context/BoardContext";
import { ThemeContext } from "../context/ThemeContext";
import API from "../api/axios";
import {
  LayoutDashboard,
  Plus,
  Trash2,
} from "lucide-react";

export default function Sidebar() {
  const { boards, fetchBoards } = useContext(BoardContext);
  const { dark } = useContext(ThemeContext);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const createBoard = async (title) => {
    if (!title.trim()) return;

    try {
      await API.post("/boards", { title });
      toast.success("Board created");
      fetchBoards();
    } catch {
      toast.error("Failed to create board");
    }
  };

  const deleteBoard = async (id) => {
    if (!window.confirm("Delete this board?")) return;
    await API.delete(`/boards/${id}`);
    fetchBoards();
  };

  return (
    <div className="h-full p-4">
      {/* HOVER EXPAND SIDEBAR */}
      <div
        className={`group h-full transition-all duration-300 flex flex-col rounded-2xl border
        w-20 hover:w-64
        ${
          dark
            ? "bg-[#111111] border-white/10"
            : "bg-white border-black/10 shadow-sm"
        }`}
      >
        {/* HEADER */}
        <div className="px-4 py-4">
          <h2 className="text-sm font-semibold tracking-wide opacity-0 group-hover:opacity-100 transition">
            Boards
          </h2>
        </div>

        {/* CREATE BUTTON */}
        <div className="px-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm transition ${
              dark ? "hover:bg-white/10" : "hover:bg-black/5"
            }`}
          >
            <Plus size={16} />
            <span className="opacity-0 group-hover:opacity-100 transition">
              New Board
            </span>
          </button>
        </div>

        {/* LIST */}
        <div className="flex flex-col gap-1 mt-4 px-2 flex-1 overflow-y-hidden group-hover:overflow-y-auto scrollbar-hide">

          <SidebarItem
            icon={<LayoutDashboard size={16} />}
            label="Dashboard"
            active={location.pathname === "/dashboard"}
            onClick={() => navigate("/dashboard")}
          />

          {boards.map((board) => {
            const isActive =
              location.pathname === `/board/${board._id}`;

            return (
              <SidebarItem
                key={board._id}
                icon={<span className="text-xs">📋</span>}
                label={board.title}
                active={isActive}
                onClick={() => navigate(`/board/${board._id}`)}
                rightAction={
                  <Trash2
                    size={14}
                    className="opacity-0 group-hover:opacity-40 hover:text-red-500 transition"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteBoard(board._id);
                    }}
                  />
                }
              />
            );
          })}
        </div>

        {/* MODAL */}
        <CreateBoardModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreate={createBoard}
        />
      </div>
    </div>
  );
}

/* SIDEBAR ITEM */
function SidebarItem({
  icon,
  label,
  active,
  onClick,
  rightAction,
}) {
  return (
    <div
      onClick={onClick}
      className={`relative group/item flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer text-sm transition
      ${
        active
          ? "bg-red-500/10 text-red-500"
          : "opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"
      }`}
    >
      {/* ACTIVE INDICATOR */}
      {active && (
        <div className="absolute left-0 top-1 bottom-1 w-[3px] bg-red-500 rounded-r"></div>
      )}

      <div className="flex items-center gap-3 ml-1">
        {icon}
        <span className="opacity-0 group-hover:opacity-100 transition truncate">
          {label}
        </span>
      </div>

      <div className="opacity-0 group-hover:opacity-100 transition">
        {rightAction}
      </div>
    </div>
  );
}