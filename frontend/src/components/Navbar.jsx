"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, handleLogout } = useAuth();
  const navlinks = [
    {
      name: "home",
      path: "/",
      isauth: true,
      btn: false,
    },
    {
      name: "profile",
      path: "/profile",
      isauth: true,
      btn: false,
    },
    {
      name: "login",
      path: "/login",
      isauth: false,
      btn: false,
    },
    {
      name: "register",
      path: "/register",
      isauth: false,
      btn: true,
    },
  ];
  return (
    <nav className="sticky top-0 z-50">
      <div className="backdrop-blur-xl bg-card/70 border-b border-soft">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold">
            <span className="text-accent">Secure</span>Todo
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6  capitalize">
            {navlinks.map((item, idx) => {
              if (item.isauth && user) {
                return (
                  <>
                    <Link
                      key={idx}
                      href={item.path}
                      className={`${item.btn ? "bg-accent text-white px-4 py-1 rounded-lg hover:opacity-90 transition" : "hover:text-accent transition"}`}
                    >
                      {item.name}
                    </Link>
                  </>
                );
              } else if (!item.isauth && !user) {
                return (
                  <>
                    <Link
                      key={idx}
                      href={item.path}
                      className={`${item.btn ? "bg-accent text-white px-4 py-1 rounded-lg hover:opacity-90 transition" : "hover:text-accent transition"}`}
                    >
                      {item.name}
                    </Link>
                  </>
                );
              }
            })}
            {user && (
              <button onClick={handleLogout} className="bg-accent text-white px-4 py-1 rounded-lg hover:opacity-90 transition">
                Logout
              </button>
            )}
            <ThemeToggle />
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            open ? "max-h-96 py-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col items-center gap-4 ">
            {navlinks.map((item, idx) => {
              if (item.isauth && user) {
                return (
                  <>
                    <Link
                      key={idx}
                      href={item.path}
                      onClick={() => setOpen(false)}
                      className={` ${item.btn ? "bg-accent text-white px-4 py-2 rounded-lg" : "hover:text-accent transition"}`}
                    >
                      {item.name}
                    </Link>
                  </>
                );
              } else if (!item.isauth && !user) {
                return (
                  <>
                    <Link
                      key={idx}
                      href={item.path}
                      className={`${item.btn ? "bg-accent text-white px-4 py-1 rounded-lg hover:opacity-90 transition" : "hover:text-accent transition"}`}
                    >
                      {item.name}
                    </Link>
                  </>
                );
              }
            })}
             {user && (
              <button onClick={handleLogout} className="bg-accent text-white px-4 py-1 rounded-lg hover:opacity-90 transition">
                Logout
              </button>
            )}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
