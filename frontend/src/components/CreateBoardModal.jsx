import { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";

export default function CreateBoardModal({
  isOpen,
  onClose,
  onCreate,
  label = "Create Board",
  placeholder = "Enter name...",
}) {
  const [title, setTitle] = useState("");
  const { dark } = useContext(ThemeContext);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!title.trim()) return;
    onCreate(title);
    setTitle("");
    onClose();
  };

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
        className={`relative w-[360px] p-6 rounded-2xl border shadow-xl ${
          dark
            ? "bg-[#111111] border-white/10 text-white"
            : "bg-white border-black/10 text-[#1a1a1a]"
        }`}
      >
        {/* HEADER */}
        <div className="mb-5">
          <h2 className="text-lg font-semibold">
            {label}
          </h2>
          <p className="text-xs opacity-50 mt-1">
            Give your board a clear name
          </p>
        </div>

        {/* INPUT */}
        <input
          type="text"
          placeholder={placeholder}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`w-full px-3 py-2.5 rounded-lg text-sm outline-none transition mb-5 ${
            dark
              ? "bg-black/40 border border-white/10 focus:border-red-500"
              : "bg-[#f5f5f7] border border-black/10 focus:border-red-500"
          }`}
        />

        {/* ACTIONS */}
        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg opacity-60 hover:opacity-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition shadow-sm"
          >
            Create
          </button>

        </div>
      </motion.div>
    </div>
  );
}