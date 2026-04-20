import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import Column from "../components/Column";
import CreateBoardModal from "../components/CreateBoardModal";
import { ThemeContext } from "../context/ThemeContext";

export default function Board() {
  const { id } = useParams();
  const { dark } = useContext(ThemeContext);

  const [tasks, setTasks] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await API.get(`/tasks/${id}`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      setTasks([]);
    }
  };

  const createTask = async (title) => {
    if (!title) return;
    await API.post("/tasks", { title, boardId: id });
    fetchTasks();
  };

  useEffect(() => {
    setTasks([]);
    fetchTasks();
  }, [id]);

  return (
    <div
      className={`flex flex-col h-full ${
        dark
          ? "bg-[#0b0b0c] text-white"
          : "bg-[#f5f5f7] text-[#1a1a1a]"
      }`}
    >
      {/* 🔥 HEADER */}
      <div
        className={`sticky top-0 z-10 px-6 py-4 flex items-center justify-between border-b ${
          dark ? "border-white/10" : "border-black/10"
        }`}
      >
        {/* LEFT */}
        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            Board
          </h1>
          <p className="text-xs opacity-50 mt-1">
            Manage your tasks efficiently
          </p>
        </div>

        {/* RIGHT */}
        <button
          onClick={() => setOpenModal(true)}
          className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition shadow-sm"
        >
          + Add Task
        </button>
      </div>

      {/* 🔥 BOARD AREA */}
      <div className="flex-1 overflow-x-auto">

        <div className="flex gap-6 px-6 py-6 min-w-max">

          <Column
            title="Todo"
            status="todo"
            tasks={tasks.filter((t) => t.status === "todo")}
            refresh={fetchTasks}
          />

          <Column
            title="Doing"
            status="doing"
            tasks={tasks.filter((t) => t.status === "doing")}
            refresh={fetchTasks}
          />

          <Column
            title="Done"
            status="done"
            tasks={tasks.filter((t) => t.status === "done")}
            refresh={fetchTasks}
          />

        </div>
      </div>

      {/* 🔥 MODAL */}
      <CreateBoardModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onCreate={createTask}
        label="Create Task"
        placeholder="Task title..."
      />
    </div>
  );
}