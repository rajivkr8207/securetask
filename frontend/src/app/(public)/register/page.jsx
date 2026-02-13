"use client";

import { useState } from "react";
import Link from "next/link";
import { RegisterUser } from "@/lib/api/auth";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    fullname: "",
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false)
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const res = await RegisterUser(form)
      toast.success(res.message)
      router.push('/login')
    } catch (error) {
      toast.error('username or email is already taken')
      console.error(error);
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      {/* Smoke Card */}
      <div className="w-full max-w-md p-8 rounded-2xl
                      bg-card/70 backdrop-blur-xl
                      border border-soft shadow-xl">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-2">
          Create Account
        </h1>
        <p className="text-sm opacity-70 mb-6">
          Start managing your tasks today
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="block mb-1 text-sm">Full Name</label>
            <input
              type="text"
              name="fullname"
              value={form.fullname}
              onChange={handleChange}
              placeholder="enter fullname"
              required
              autoComplete="off"
              className="w-full px-4 py-2 rounded-lg
                         bg-transparent border border-soft
                         outline-none focus:ring-2
                         focus:ring-[rgb(var(--accent))]"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block mb-1 text-sm">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="enter username"
              required
              autoComplete="off"
              className="w-full px-4 py-2 rounded-lg
                         bg-transparent border border-soft
                         outline-none focus:ring-2
                         focus:ring-[rgb(var(--accent))]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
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
            {loading ? 'loading...' : 'Register'}
          </button>

        </form>

        {/* Footer */}
        <p className="text-sm mt-6 text-center opacity-80">
          Already have an account?{" "}
          <Link href="/login" className="text-accent">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}
