import { NavLink } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Layers,
  ClipboardCheck,
  Library,
  BarChart3,
  Briefcase,
  Settings,
  Sun,
  Moon,
} from 'lucide-react';
import { Logo } from './Logo.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/hari/1', label: 'Belajar', icon: BookOpen, matchPrefix: '/hari' },
  { to: '/kosakata', label: 'Kosakata', icon: Layers },
  { to: '/tes', label: 'Tes JFT', icon: ClipboardCheck },
  { to: '/bekal', label: 'Bekal', icon: Library },
  { to: '/evaluasi', label: 'Evaluasi', icon: BarChart3 },
  { to: '/ssw', label: 'SSW', icon: Briefcase },
];

export function Header({ theme, onToggleTheme, onOpenSettings, nextDay = 1 }) {
  const isDarkActive =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('dark'));

  const items = NAV_ITEMS.map((item) =>
    item.matchPrefix === '/hari' ? { ...item, to: `/hari/${nextDay}` } : item
  );

  return (
    <header className="sticky top-0 z-30 safe-top bg-paper-light/90 dark:bg-paper-dark/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-3 sm:px-5 h-16 flex items-center justify-between gap-2">
        <NavLink
          to="/"
          className="rounded-xl focus-visible:ring-2 focus-visible:ring-pine-600 shrink-0"
          aria-label="Ke beranda zuna JFT"
        >
          <Logo />
        </NavLink>

        {/* Desktop nav */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={label}
              to={to}
              end={end}
              className={({ isActive }) => {
                const active =
                  isActive ||
                  (label === 'Belajar' &&
                    typeof window !== 'undefined' &&
                    window.location.pathname.startsWith('/hari'));
                return `whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-[13px] font-semibold transition-colors ${
                  active
                    ? 'bg-pine-100 text-pine-800 dark:bg-pine-900/50 dark:text-pine-200'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/70'
                }`;
              }}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="h-10 w-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={isDarkActive ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
          >
            {isDarkActive ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="h-10 inline-flex items-center gap-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-paper-darkCard text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-semibold"
            aria-label="Buka pengaturan"
          >
            <Settings className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="hidden sm:inline">Pengaturan</span>
          </button>
        </div>
      </div>

      {/* Mobile/tablet nav */}
      <nav
        aria-label="Navigasi seluler"
        className="lg:hidden grid grid-cols-7 border-t border-slate-200/70 dark:border-slate-800/70 bg-paper-light/95 dark:bg-paper-dark/95"
      >
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) => {
              const active =
                isActive ||
                (label === 'Belajar' &&
                  typeof window !== 'undefined' &&
                  window.location.pathname.startsWith('/hari'));
              return `min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold transition-colors ${
                active
                  ? 'text-pine-700 dark:text-pine-300 bg-pine-50/90 dark:bg-pine-950/50'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`;
            }}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">{label}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
