import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import Logo from './Logo.jsx';

const TOOL_LINKS = [
  { to: '/assistant', label: 'AI Assistant', desc: 'Ask pharmacy study questions' },
  { to: '/drug-explorer', label: 'Drug Explorer', desc: '18+ curated drug monographs' },
  { to: '/notes', label: 'Smart Notes', desc: 'Turn topics into exam notes' },
  { to: '/quiz', label: 'Quiz Generator', desc: 'AI MCQs with explanations' },
  { to: '/flashcards', label: 'Flashcards', desc: '3D flip recall & AI decks' },
  { to: '/pharmacognosy', label: 'Pharmacognosy Hub', desc: 'Medicinal plants library' },
  { to: '/dictionary', label: 'Pharmacy Dictionary', desc: 'Terms & abbreviations' },
];

export default function Navbar({ aiConfigured, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setToolsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-sky-50 text-[#0284C7]' : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
    }`;

  const isToolRoute = TOOL_LINKS.some((t) => location.pathname === t.to);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0 focus:outline-none">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              aria-expanded={toolsOpen}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isToolRoute || toolsOpen
                  ? 'bg-sky-50 text-[#0284C7]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
              }`}
            >
              Study Tools
              <ChevronDown
                className={`h-4 w-4 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {toolsOpen && (
              <div className="animate-fade-in absolute left-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                {TOOL_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`block rounded-xl px-3 py-2 transition ${
                      location.pathname === item.to ? 'bg-sky-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#0F172A]">{item.label}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/assistant" className={navClass}>
            AI Assistant
          </NavLink>
          <NavLink to="/drug-explorer" className={navClass}>
            Drugs
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:border-sky-300 hover:text-[#0284C7]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <span
            title={
              aiConfigured
                ? 'Gemini AI API key detected on backend'
                : 'Offline datasets ready — add GEMINI_API_KEY in .env to enable AI'
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
              aiConfigured
                ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                : 'bg-amber-50 text-amber-800 ring-amber-200'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                aiConfigured ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
            {aiConfigured ? 'AI Ready' : 'Key Setup Needed'}
          </span>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-xl p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="mb-3 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
                aiConfigured
                  ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                  : 'bg-amber-50 text-amber-800 ring-amber-200'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  aiConfigured ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {aiConfigured ? 'Gemini AI Ready' : 'AI Key Setup Needed'}
            </span>
          </div>

          <div className="space-y-1">
            <NavLink to="/" end className={({ isActive }) => `block rounded-xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-sky-50 text-[#0284C7]' : 'text-slate-700'}`}>
              Home
            </NavLink>
            <div className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Study Tools
            </div>
            {TOOL_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-sky-50 text-[#0284C7]' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="border-t border-slate-100 pt-2">
              <NavLink to="/about" className={({ isActive }) => `block rounded-xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-sky-50 text-[#0284C7]' : 'text-slate-700'}`}>
                About Us
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) => `block rounded-xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-sky-50 text-[#0284C7]' : 'text-slate-700'}`}>
                Contact Us
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
