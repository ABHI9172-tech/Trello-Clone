import { useDrop } from "react-dnd";
import { useContext } from "react";
import API from "../api/axios";
import TaskCard from "./TaskCard";
import { ThemeContext } from "../context/ThemeContext";

export default function Column({
  title,
  status,
  tasks,
  refresh,
}) {
  const { dark } = useContext(ThemeContext);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "TASK",
    drop: async (item) => {
      if (item.status === status) return;

      await API.put(`/tasks/${item._id}`, { status });
      refresh();
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`min-w-[320px] max-w-[320px] rounded-2xl p-4 border transition-all duration-300 flex flex-col
      ${
        dark
          ? "bg-[#111111] border-white/10"
          : "bg-white border-black/10"
      }
      ${isOver ? "ring-2 ring-red-500/50 shadow-md shadow-red-500/10" : ""}
      `}
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-sm font-semibold tracking-wide">
          {title}
        </h2>

        <span
          className={`text-xs px-2 py-0.5 rounded-md ${
            dark
              ? "bg-white/10 text-white/70"
              : "bg-black/5 text-black/60"
          }`}
        >
          {tasks.length}
        </span>
      </div>

      {/* TASK LIST */}
      <div className="flex flex-col gap-3 flex-1 min-h-[120px]">

        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} refresh={refresh} />
        ))}

        {/* EMPTY STATE */}
        {tasks.length === 0 && (
          <div className="text-xs text-center py-6 opacity-40">
            No tasks yet
          </div>
        )}
      </div>
    </div>
  );
}