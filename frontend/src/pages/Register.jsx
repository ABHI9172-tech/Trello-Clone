import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [focus, setFocus] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [dark, setDark] = useState(true);
  const [particles, setParticles] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const generated = Array.from({ length: 50 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 3 + 2,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 5,
      dx: Math.random() * 200 - 100,
      dy: Math.random() * 200 - 100,
    }));
    setParticles(generated);
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      toast.success("Registered successfully 🎉");
      navigate("/");
    } catch {
      toast.error("Registration failed");
    }
  };

  return (
    <div
      className={`${
        dark
          ? "bg-[#0b0b0c] text-white"
          : "bg-[#f5f5f7] text-[#1a1a1a]"
      } min-h-[120vh] relative overflow-hidden transition-all duration-500`}
    >
      {/* 🌌 PARTICLES */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              dark
                ? "bg-white/70 shadow-[0_0_10px_rgba(255,255,255,0.6)]"
                : "bg-gray-500/30 shadow-[0_0_6px_rgba(0,0,0,0.15)]"
            }`}
            style={{ width: p.size, height: p.size }}
            initial={{ x: p.x, y: p.y, opacity: 0 }}
            animate={{
              x: [p.x, p.x + p.dx, p.x],
              y: [p.y, p.y + p.dy, p.y],
              opacity: [0, 0.7, 0.4],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* 🔴 GLOW */}
      <div className="absolute w-[600px] h-[600px] bg-red-500 opacity-10 blur-[150px] top-[-150px] left-[-150px]" />
      <div className="absolute w-[500px] h-[500px] bg-red-600 opacity-10 blur-[120px] bottom-[-150px] right-[-150px]" />

      {/* NAVBAR */}
      <div className="relative z-10 flex justify-between items-center px-10 py-6">
        <h1
          onClick={() => navigate("/")}
          className="text-lg font-semibold tracking-widest cursor-pointer"
        >
          Trello Clone Lite
        </h1>

        <div className="flex gap-3 items-center">
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 border rounded-lg text-sm hover:scale-105 transition"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => navigate("/")}
            className={`px-4 py-2 rounded-lg border transition ${
              dark
                ? "border-white/20 hover:bg-white hover:text-black"
                : "border-black/20 hover:bg-black hover:text-white"
            }`}
          >
            Login
          </button>
        </div>
      </div>

      {/* HERO SECTION (NOT CENTERED — MORE NATURAL) */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-32">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="text-6xl font-bold leading-tight">
            Create Account <br />
            <span className="text-red-500">Start Your Journey.</span>
          </h1>

          <p className="mt-6 text-lg opacity-70 max-w-xl mx-auto">
            Join and manage your work efficiently with a modern Kanban system.
          </p>
        </motion.div>

        {/* FORM CENTERED BELOW HERO */}
        <div className="flex justify-center">
          <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02}>
            <motion.form
              onSubmit={handleRegister}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-10 rounded-3xl w-[380px] backdrop-blur-xl border ${
                dark
                  ? "bg-white/5 border-white/10"
                  : "bg-white/70 border-black/10 shadow-lg"
              } shadow-xl`}
            >
              {/* NAME */}
              <div className="relative mb-6">
                <input
                  type="text"
                  onFocus={() => setFocus("name")}
                  onBlur={() => setFocus(null)}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full p-3 bg-transparent border-b outline-none"
                />
                <label
                  className={`absolute left-0 transition-all ${
                    focus === "name" || form.name
                      ? "-top-3 text-xs text-red-500"
                      : "top-3 opacity-50"
                  }`}
                >
                  Name
                </label>
              </div>

              {/* EMAIL */}
              <div className="relative mb-6">
                <input
                  type="email"
                  onFocus={() => setFocus("email")}
                  onBlur={() => setFocus(null)}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full p-3 bg-transparent border-b outline-none"
                />
                <label
                  className={`absolute left-0 transition-all ${
                    focus === "email" || form.email
                      ? "-top-3 text-xs text-red-500"
                      : "top-3 opacity-50"
                  }`}
                >
                  Email
                </label>
              </div>

              {/* PASSWORD */}
              <div className="relative mb-6">
                <input
                  type={showPassword ? "text" : "password"}
                  onFocus={() => setFocus("password")}
                  onBlur={() => setFocus(null)}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full p-3 pr-10 bg-transparent border-b outline-none"
                />
                <label
                  className={`absolute left-0 transition-all ${
                    focus === "password" || form.password
                      ? "-top-3 text-xs text-red-500"
                      : "top-3 opacity-50"
                  }`}
                >
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-2 text-sm opacity-60 hover:opacity-100"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>

              {/* BUTTON */}
              <button className="w-full bg-red-600 py-3 rounded-lg hover:bg-red-700 transition shadow-lg shadow-red-500/30 hover:shadow-red-500/60">
                Create Account
              </button>

              {/* FOOTER */}
              <p className="text-center text-sm opacity-60 mt-5">
                Already have an account?{" "}
                <span
                  onClick={() => navigate("/")}
                  className="cursor-pointer underline hover:text-red-500"
                >
                  Login
                </span>
              </p>
            </motion.form>
          </Tilt>
        </div>
      </div>
    </div>
  );
}