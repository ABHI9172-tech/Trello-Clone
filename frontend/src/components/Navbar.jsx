import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Logo from "../components/Logo";

export default function Navbar() {
  const { logout } = useContext(AuthContext);
  const { dark, toggleTheme } = useContext(ThemeContext);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <div
      className={`h-[72px] flex items-center justify-between px-8 border-b ${
        dark
          ? "border-white/10 bg-[#0b0b0c]"
          : "border-black/10 bg-[#f5f5f7]"
      }`}
    >
      {/* LEFT */}
      <div
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-3 cursor-pointer"
      >
        <div className="scale-75">
          <Logo />
        </div>

        <span className="text-sm font-semibold tracking-wide">
          Trello Lite
        </span>
      </div>


      {/* RIGHT */}
      <div className="flex items-center gap-3">

        <button
          onClick={toggleTheme}
          className={`px-3 py-1 rounded-lg border text-sm transition ${
            dark
              ? "border-white/10 hover:bg-white/10"
              : "border-black/10 hover:bg-black/5"
          }`}
        >
          {dark ? "☀️" : "🌙"}
        </button>

        <button
          onClick={handleLogout}
          className="px-4 py-1.5 rounded-lg text-sm bg-red-500 text-white hover:opacity-90 transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
}