import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { findUser, setSessionUser } from "../utils/auth";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = findUser(form.email);
    if (!user || user.password !== form.password) {
      setError("Invalid credentials.");
      return;
    }
    setSessionUser(user);
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-2">
      <form className="neumorphic w-full max-w-md p-10 flex flex-col gap-6 shadow-xl" onSubmit={handleSubmit}>
        <h2 className="text-3xl font-extrabold text-indigo-700 mb-2 text-center tracking-tight">Login</h2>
        {error && <div className="text-red-500 mb-2 text-center font-medium">{error}</div>}
        <input
          className="neumorphic-input w-full p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-700 placeholder-gray-400"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          type="email"
        />
        <input
          className="neumorphic-input w-full p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-700 placeholder-gray-400"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          type="password"
        />
        <button
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white p-3 rounded-lg font-semibold shadow"
          type="submit"
        >
          Login
        </button>
        <div className="mt-2 text-sm text-center">
          Don't have an account? <a href="/signup" className="text-indigo-600 hover:underline font-medium">Sign Up</a>
        </div>
      </form>
    </div>
  );
} 