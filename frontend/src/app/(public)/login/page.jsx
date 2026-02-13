"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { handlelogin } = useAuth();
  const [form, setForm] = useState({
    useroremail: "",
    password: "",
  });
  const [loading, setLoading] = useState(false)
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    await handlelogin(form);
    setLoading(false)
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      {/* Smoke Card */}
      <div
        className="w-full max-w-md p-8 rounded-2xl 
                      bg-card/70 backdrop-blur-xl 
                      border border-soft shadow-xl"
      >
        {/* Title */}
        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
        <p className="text-sm opacity-70 mb-6">
          Login to continue managing your tasks
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block mb-1 text-sm">Username or Email</label>
            <input
              type="text"
              name="useroremail"
              value={form.useroremail}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              autoComplete="off"
              className="w-full px-4 py-2 rounded-lg 
                         bg-transparent border border-soft
                         outline-none focus:ring-2 
                         focus:ring-[rgb(var(--accent))]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              autoComplete="off"
              className="w-full px-4 py-2 rounded-lg 
                         bg-transparent border border-soft
                         outline-none focus:ring-2 
                         focus:ring-[rgb(var(--accent))]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg 
                       bg-accent text-white font-medium
                       hover:opacity-90 transition"
          >
            {loading ? 'loading..': 'Login'}
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm mt-6 text-center opacity-80">
          Don’t have an account?{" "}
          <Link href="/register" className="text-accent">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
