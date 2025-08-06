"use client";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="z-50 w-full backdrop-blur-md bg-gradient-to-r from-slate-900/70 via-indigo-900/60 to-cyan-900/70 border-b border-slate-700/40 shadow-xl transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent tracking-wider">
          Model Forge
        </h1>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-slate-200 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Menu */}
        <ul
          className={`flex flex-col md:flex-row absolute md:static top-full left-0 w-full md:w-auto bg-slate-900/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-0 shadow-lg md:shadow-none mt-2 md:mt-0 rounded-b-xl md:rounded-none overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen ? "opacity-100 visible" : "opacity-0 invisible md:opacity-100 md:visible"
          }`}
        >
          {["Home", "Documentation", "About"].map((item, idx) => (
            <li key={idx}>
              <a
                href="#"
                className="block px-5 py-3 text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-cyan-600 transition-all duration-300 border-b border-slate-800 md:border-none"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
