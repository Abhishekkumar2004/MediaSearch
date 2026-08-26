import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="border-b border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-4 shadow-lg sm:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-[var(--text-primary)] transition hover:text-[var(--accent-hover)]"
        >
          Media<span className="text-[var(--accent)]">Search</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
              location.pathname === "/"
                ? "bg-[var(--accent)] text-white shadow-lg"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-white"
            }`}
          >
            Search
          </Link>

          <Link
            to="/collection"
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
              location.pathname === "/collection"
                ? "bg-[var(--accent)] text-white shadow-lg"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-white"
            }`}
          >
            Collection
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;