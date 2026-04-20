import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [focus, setFocus] = useState(null);
  const [dark, setDark] = useState(true);
  const [particles, setParticles] = useState([]);

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  // ✅ Email validator
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // ✅ Stable particle system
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

  const handleLogin = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    if (!isValidEmail(form.email)) {
      toast.error("Enter a valid email address");
      return;
    }

    try {
      const res = await API.post("/auth/login", form);
      login(res.data.token);
      toast.success("Login successful 🚀");
      navigate("/dashboard");
    } catch {
      toast.error("Invalid credentials");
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

      {/* 🔴 RED GLOW */}
      <div className="absolute w-[600px] h-[600px] bg-red-500 opacity-10 blur-[150px] top-[-150px] left-[-150px]" />
      <div className="absolute w-[500px] h-[500px] bg-red-600 opacity-10 blur-[120px] bottom-[-150px] right-[-150px]" />

      {/* NAVBAR */}
      <div className="relative z-10 flex justify-between items-center px-10 py-6">
        <h1 className="text-lg font-semibold tracking-widest">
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
            onClick={() => navigate("/register")}
            className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition shadow-md shadow-red-500/30"
          >
            Register
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="text-6xl font-bold leading-tight">
            Welcome Back <br />
            <span className="text-red-500">Let’s Get Started.</span>
          </h1>

          <p className="mt-6 text-lg opacity-70 max-w-xl mx-auto">
            Log in to continue managing your tasks and workflows efficiently.
          </p>
        </motion.div>

        {/* FORM */}
        <div className="flex justify-center">
          <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02}>
            <motion.form
              onSubmit={handleLogin}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-10 rounded-3xl w-[380px] backdrop-blur-xl border ${
                dark
                  ? "bg-white/5 border-white/10"
                  : "bg-white/70 border-black/10 shadow-lg"
              } shadow-xl`}
            >
              {/* EMAIL */}
              <div className="relative mb-6">
                <input
                  type="email"
                  required
                  value={form.email}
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
                  type="password"
                  required
                  value={form.password}
                  onFocus={() => setFocus("password")}
                  onBlur={() => setFocus(null)}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full p-3 bg-transparent border-b outline-none"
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
              </div>

              {/* BUTTON */}
              <button className="w-full bg-red-600 py-3 rounded-lg hover:bg-red-700 transition shadow-lg shadow-red-500/30 hover:shadow-red-500/60">
                Login
              </button>
            </motion.form>
          </Tilt>
        </div>
      </div>
    </div>
  );
}