
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("pathai_token");
  const storedUser = localStorage.getItem("pathai_user");

  let user = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  const firstName =
    user?.name?.split(" ")[0] || "User";

  const getInitial = () =>
    firstName.charAt(0).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("pathai_token");
    localStorage.removeItem("pathai_user");

    setMenuOpen(false);
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return location.pathname.startsWith(path);
  };

  const navLinkClass = (path) => `
    relative px-3 py-2 rounded-lg text-sm font-medium transition
    ${
      isActive(path)
        ? "text-blue-600 bg-blue-50"
        : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
    }
  `;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        <div className="h-[72px] flex items-center justify-between">

          {/* ================= LOGO ================= */}

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 group"
          >

            <div className="relative">

              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-500/20 group-hover:scale-105 transition duration-200">
                P
              </div>

              <span className="absolute -right-1 -top-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white" />

            </div>

            <div>

              <div className="text-xl font-extrabold tracking-tight text-slate-900">
                PATH<span className="text-blue-600">AI</span>
              </div>

              <div className="hidden sm:block text-[9px] font-semibold tracking-[0.18em] text-slate-400 uppercase -mt-1">
                Career Intelligence
              </div>

            </div>

          </Link>


          {/* ================= DESKTOP NAV ================= */}

          <div className="hidden md:flex items-center gap-1">

            <Link
              to="/"
              className={navLinkClass("/")}
            >
              Home
            </Link>

            {token && (
              <>
                <Link
                  to="/dashboard"
                  className={navLinkClass("/dashboard")}
                >
                  Dashboard
                </Link>

                <Link
                  to="/roadmap"
                  className={navLinkClass("/roadmap")}
                >
                  Roadmap
                </Link>

                <Link
                  to="/assessment"
                  className={navLinkClass("/assessment")}
                >
                  Assessment
                </Link>

                <Link
                  to="/recommendations"
                  className={navLinkClass("/recommendations")}
                >
                  Recommendations
                </Link>

                {/* AI Assistant */}
                <Link
                  to="/chat"
                  className={`
                    ml-2 flex items-center gap-2 px-3.5 py-2 rounded-xl
                    text-sm font-semibold transition
                    ${
                      isActive("/chat")
                        ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                        : "bg-slate-950 text-white hover:bg-blue-600"
                    }
                  `}
                >
                  <span className="text-xs">✦</span>
                  AI Assistant
                </Link>
              </>
            )}

          </div>


          {/* ================= DESKTOP ACTIONS ================= */}

          <div className="hidden md:flex items-center gap-3">

            {token ? (
              <>

                {/* Profile */}
                <Link
                  to="/profile"
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-xl
                    transition
                    ${
                      isActive("/profile")
                        ? "bg-blue-50"
                        : "hover:bg-slate-50"
                    }
                  `}
                >

                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xs font-bold">
                    {getInitial()}
                  </div>

                  <div className="text-left">

                    <p className="text-xs font-bold text-slate-800">
                      {firstName}
                    </p>

                    <p className="text-[10px] text-slate-400">
                      My profile
                    </p>

                  </div>

                </Link>


                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:border-red-200 hover:text-red-600 hover:bg-red-50 transition"
                >
                  Logout
                </button>

              </>
            ) : (
              <>

                <Link
                  to="/login"
                  className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-blue-600 transition"
                >
                  Log in
                </Link>

                <Link
                  to="/signup"
                  className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-950 text-white text-sm font-semibold hover:bg-blue-600 transition shadow-sm"
                >
                  Get Started

                  <span className="group-hover:translate-x-0.5 transition">
                    →
                  </span>

                </Link>

              </>
            )}

          </div>


          {/* ================= MOBILE BUTTON ================= */}

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >

            {menuOpen ? (
              <span className="text-2xl leading-none">
                ×
              </span>
            ) : (
              <span className="text-lg">
                ☰
              </span>
            )}

          </button>

        </div>


        {/* ================= MOBILE MENU ================= */}

        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 py-4">

            <div className="flex flex-col gap-1">

              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className={`
                  px-4 py-3 rounded-xl text-sm font-medium
                  ${
                    isActive("/")
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-700 hover:bg-slate-50"
                  }
                `}
              >
                Home
              </Link>


              {token ? (
                <>

                  <Link
                    to="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className={mobileLinkClass(isActive("/dashboard"))}
                  >
                    📊 Dashboard
                  </Link>

                  <Link
                    to="/roadmap"
                    onClick={() => setMenuOpen(false)}
                    className={mobileLinkClass(isActive("/roadmap"))}
                  >
                    🗺️ Roadmap
                  </Link>

                  <Link
                    to="/assessment"
                    onClick={() => setMenuOpen(false)}
                    className={mobileLinkClass(isActive("/assessment"))}
                  >
                    🎯 Assessment
                  </Link>

                  <Link
                    to="/recommendations"
                    onClick={() => setMenuOpen(false)}
                    className={mobileLinkClass(
                      isActive("/recommendations")
                    )}
                  >
                    📈 Recommendations
                  </Link>


                  {/* Mobile AI */}
                  <Link
                    to="/chat"
                    onClick={() => setMenuOpen(false)}
                    className={`
                      mt-2 flex items-center gap-3 px-4 py-3 rounded-xl
                      text-sm font-semibold
                      ${
                        isActive("/chat")
                          ? "bg-blue-600 text-white"
                          : "bg-slate-950 text-white hover:bg-blue-600"
                      }
                    `}
                  >
                    <span>✦</span>
                    AI Career Assistant
                  </Link>


                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className={mobileLinkClass(isActive("/profile"))}
                  >
                    👤 Profile
                  </Link>


                  <button
                    onClick={handleLogout}
                    className="mt-2 px-4 py-3 rounded-xl bg-red-50 text-red-600 text-sm font-semibold text-left hover:bg-red-100 transition"
                  >
                    ↪ Logout
                  </button>

                </>
              ) : (
                <>

                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Log in
                  </Link>

                  <Link
                    to="/signup"
                    onClick={() => setMenuOpen(false)}
                    className="mt-2 px-4 py-3 rounded-xl bg-slate-950 text-white text-sm font-semibold text-center hover:bg-blue-600 transition"
                  >
                    Get Started →
                  </Link>

                </>
              )}

            </div>

          </div>
        )}

      </div>

    </nav>
  );
}


/* ================= MOBILE LINK HELPER ================= */

function mobileLinkClass(active) {
  return `
    px-4 py-3 rounded-xl text-sm font-medium transition
    ${
      active
        ? "bg-blue-50 text-blue-600"
        : "text-slate-700 hover:bg-slate-50"
    }
  `;
}
