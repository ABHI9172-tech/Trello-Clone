export default function Logo() {
  return (
    <div className="relative group cursor-pointer">

      {/* 🔴 SOFT GLOW (SUBTLE) */}
      <div className="absolute inset-0 rounded-2xl bg-red-500/10 blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>

      {/* MAIN LOGO */}
      <div
        className="
        relative w-12 h-12 rounded-2xl
        bg-gradient-to-br from-red-500 to-red-600
        flex items-center justify-center
        shadow-md shadow-red-500/20
        transition-all duration-300
        group-hover:scale-105"
      >

        {/* INNER GRID (KANBAN STYLE) */}
        <div className="grid grid-cols-2 gap-[3px]">

          <div className="w-2 h-3 rounded-sm bg-white/90"></div>
          <div className="w-2 h-4 rounded-sm bg-white/70"></div>
          <div className="w-2 h-4 rounded-sm bg-white/80"></div>
          <div className="w-2 h-2 rounded-sm bg-white/60"></div>

        </div>

        {/* ✨ LIGHT SWEEP (SUBTLE) */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
        </div>
      </div>
    </div>
  );
}