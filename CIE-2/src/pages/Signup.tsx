import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveUser, findUser } from "../utils/auth";
import { UserType } from "../types/user";
import { v4 as uuidv4 } from "uuid";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", type: "user" as UserType });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }
    if (findUser(form.email)) {
      setError("User already exists.");
      return;
    }
    saveUser({ ...form, id: uuidv4() });
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-2">
      <form className="neumorphic w-full max-w-md p-10 flex flex-col gap-6 shadow-xl" onSubmit={handleSubmit}>
        <h2 className="text-3xl font-extrabold text-indigo-700 mb-2 text-center tracking-tight">Sign Up</h2>
        {error && <div className="text-red-500 mb-2 text-center font-medium">{error}</div>}
        <input
          className="neumorphic-input w-full p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-700 placeholder-gray-400"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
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
        <select
          className="neumorphic-input w-full p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-700 bg-white"
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white p-3 rounded-lg font-semibold shadow"
          type="submit"
        >
          Sign Up
        </button>
        <div className="mt-2 text-sm text-center">
          Already have an account? <a href="/login" className="text-indigo-600 hover:underline font-medium">Login</a>
        </div>
      </form>
    </div>
  );
} 