import { useDrag } from "react-dnd";
import { useState, useContext } from "react";
import API from "../api/axios";
import TaskModal from "./TaskModal";
import { ThemeContext } from "../context/ThemeContext";

export default function TaskCard({ task, refresh }) {
  const [open, setOpen] = useState(false);
  const { dark } = useContext(ThemeContext);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: task,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const handleSave = async (id, data) => {
    await API.put(`/tasks/${id}`, data);
    setOpen(false);
    refresh();
  };

  const handleDelete = async (id) => {
    await API.delete(`/tasks/${id}`);
    setOpen(false);
    refresh();
  };

  // 🎨 Priority Colors
  const priorityStyles = {
    High: "bg-red-500/10 text-red-500",
    Medium: "bg-yellow-500/10 text-yellow-500",
    Low: "bg-green-500/10 text-green-500",
  };

  // 🎯 Type Colors
  const typeStyles = {
    Bug: "bg-red-500/10 text-red-400",
    Feature: "bg-blue-500/10 text-blue-400",
    Task: "bg-gray-500/10 text-gray-400",
  };

  return (
    <>
      <div
        ref={drag}
        onClick={() => setOpen(true)}
        className={`
          cursor-grab rounded-xl p-4 border transition-all duration-200
          ${
            dark
              ? "bg-[#1a1a1a] border-white/10 hover:bg-[#222222]"
              : "bg-white border-black/10 hover:bg-gray-50"
          }
          hover:shadow-md hover:scale-[1.02]
          ${isDragging ? "opacity-50 scale-95" : ""}
        `}
      >
        {/* TOP ROW (TYPE) */}
        <div className="mb-2">
          {task.type && (
            <span
              className={`text-[10px] px-2 py-1 rounded-md ${
                typeStyles[task.type] || "bg-gray-500/10"
              }`}
            >
              {task.type}
            </span>
          )}
        </div>

        {/* TITLE */}
        <h3 className="font-medium text-sm leading-snug">
          {task.title}
        </h3>

        {/* META ROW */}
        <div className="flex items-center justify-between mt-3">

          {/* PRIORITY */}
          {task.priority && (
            <div
              className={`text-[11px] px-2 py-1 rounded-md ${
                priorityStyles[task.priority] || "bg-gray-500/10"
              }`}
            >
              {task.priority}
            </div>
          )}

          {/* RIGHT SIDE (future use) */}
          <div className="text-[10px] opacity-40">
            {/* future: avatars */}
          </div>
        </div>
      </div>

      {/* MODAL */}
      <TaskModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSave={handleSave}
        onDelete={handleDelete}
        task={task}
      />
    </>
  );
}