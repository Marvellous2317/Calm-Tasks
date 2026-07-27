import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sun, Moon, Logout, Settings, Sparkles} from '../../assets/icons.js';
import { useAuthStore } from '../../store/useAuthStore.js';
import useAuth from '../hooks/useAuth.js';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
 
  const {isLoggedIn, logout}= useAuthStore();
  
  const [showDropdown, setShowDropdown] = useState(false);
  const { user } = useAuth();

  
  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0b1420]/90 backdrop-blur-md border-b border-[#c7c4d8]/30 dark:border-[#213145]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Anchor */}
        <Link to="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 bg-[#4f46e5] rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-[24px]">task_alt</span>
          </div>
          <div>
            <span className="text-xl font-bold font-headline text-[#3525cd] dark:text-indigo-400 tracking-tight">
              CalmTasks
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs font-semibold text-[#006a61] bg-[#86f2e4]/30 dark:bg-teal-900/40 px-2 py-0.5 rounded-full">
              v1.0 Focus
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-[#121f33] p-1 rounded-xl border border-slate-200 dark:border-[#213145]">
          <Link
            to="/dashboard"
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              location.pathname === '/dashboard' || location.pathname === '/'
                ? 'bg-white dark:bg-[#213145] text-[#4f46e5] dark:text-white shadow-sm'
                : 'text-[#464555] dark:text-[#c7c4d8] hover:text-[#0b1c30] dark:hover:text-white'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/settings"
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              location.pathname === '/settings'
                ? 'bg-white dark:bg-[#213145] text-[#4f46e5] dark:text-white shadow-sm'
                : 'text-[#464555] dark:text-[#c7c4d8] hover:text-[#0b1c30] dark:hover:text-white'
            }`}
          >
            Settings
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
         

          {/* User Profile */}
          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2.5 p-1 rounded-full hover:ring-2 hover:ring-[#4f46e5]/30 transition-all"
              >
                <img
                  src={user?.image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256'}
                  alt={user?.firstName}
                  className="w-9 h-9 rounded-full object-cover border-2 border-[#4f46e5]"
                />
              </button>

              {/* Profile Dropdown */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#121f33] border border-[#c7c4d8]/40 dark:border-[#213145] rounded-xl shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-[#213145]">
                    <p className="text-sm font-bold text-[#0b1c30] dark:text-white">{user.name}</p>
                    <p className="text-xs text-[#777587] truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/settings"
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#464555] dark:text-[#c7c4d8] hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 text-left"
                  >
                    <Logout className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold bg-[#4f46e5] text-white rounded-lg hover:bg-[#4338ca] transition-colors"
            >
              Log In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
