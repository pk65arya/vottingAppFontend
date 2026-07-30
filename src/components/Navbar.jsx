import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const isAdmin = user?.user?.role === "admin";

  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="text-xl font-bold tracking-wide">
            🗳️ SecureVote
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/dashboard" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
              Profile
            </Link>
            <Link to="/dashboard/vote" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
              Vote
            </Link>
            <Link to="/dashboard/elections" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
              Elections
            </Link>
            <Link to="/dashboard/feedback" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
              Feedback
            </Link>
            {isAdmin && (
              <Link to="/admin" className="hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium bg-indigo-800">
                Admin
              </Link>
            )}
            <span className="text-indigo-200 text-sm">{user?.user?.email}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded-md text-sm font-medium transition"
            >
              Logout
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-indigo-600"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block hover:bg-indigo-600 px-3 py-2 rounded-md text-sm">
              Profile
            </Link>
            <Link to="/dashboard/vote" onClick={() => setMenuOpen(false)} className="block hover:bg-indigo-600 px-3 py-2 rounded-md text-sm">
              Vote
            </Link>
            <Link to="/dashboard/elections" onClick={() => setMenuOpen(false)} className="block hover:bg-indigo-600 px-3 py-2 rounded-md text-sm">
              Elections
            </Link>
            <Link to="/dashboard/feedback" onClick={() => setMenuOpen(false)} className="block hover:bg-indigo-600 px-3 py-2 rounded-md text-sm">
              Feedback
            </Link>
            {isAdmin && (
              <Link to="/admin" onClick={() => setMenuOpen(false)} className="block hover:bg-indigo-600 px-3 py-2 rounded-md text-sm">
                Admin
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="w-full text-left bg-red-500 hover:bg-red-600 px-3 py-2 rounded-md text-sm"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
