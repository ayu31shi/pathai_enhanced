import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-navy-900">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-blue to-brand-teal flex items-center justify-center text-white text-sm">P</span>
          PathAI
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          {user ? (
            <>
              <Link to="/dashboard" className="hidden sm:inline text-sm font-medium text-slate-600 hover:text-navy-900">Dashboard</Link>
              <Link to="/roadmap" className="hidden sm:inline text-sm font-medium text-slate-600 hover:text-navy-900">Roadmap</Link>
              <Link to="/recommendations" className="hidden sm:inline text-sm font-medium text-slate-600 hover:text-navy-900">Recommendations</Link>
              <button onClick={handleLogout} className="btn-secondary !px-4 !py-2 text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-navy-900">Log in</Link>
              <Link to="/signup" className="btn-primary !px-4 !py-2 text-sm">Get Started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
