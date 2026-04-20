import { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";

export default function TaskModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  task,
}) {
  const { dark } = useContext(ThemeContext);

  const [form, setForm] = useState({
    title: "",
  });

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
      });
    }
  }, [task]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">

      {/* BACKDROP */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      {/* MODAL */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className={`relative w-[400px] p-6 rounded-2xl border shadow-xl ${
          dark
            ? "bg-[#111111] border-white/10 text-white"
            : "bg-white border-black/10 text-[#1a1a1a]"
        }`}
      >
        {/* HEADER */}
        <div className="mb-5">
          <h2 className="text-lg font-semibold">
            Edit Task
          </h2>
        </div>

        {/* TITLE */}
        <input
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          placeholder="Title"
          className={`w-full px-3 py-2.5 rounded-lg text-sm outline-none mb-5 ${
            dark
              ? "bg-black/40 border border-white/10 focus:border-red-500"
              : "bg-[#f5f5f7] border border-black/10 focus:border-red-500"
          }`}
        />

        {/* ACTIONS */}
        <div className="flex justify-between items-center">

          {/* DELETE */}
          <button
            onClick={() => onDelete(task._id)}
            className="text-sm text-red-500 hover:opacity-80 transition"
          >
            Delete
          </button>

          {/* RIGHT */}
          <div className="flex gap-3">

            <button
              onClick={onClose}
              className="text-sm opacity-60 hover:opacity-100 transition"
            >
              Cancel
            </button>

            <button
              onClick={() => onSave(task._id, form)}
              className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition shadow-sm"
            >
              Save
            </button>

          </div>
        </div>
      </motion.div>
    </div>
  );
}