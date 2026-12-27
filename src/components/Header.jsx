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
    <header className="sticky top-0 z-30 safe-top glass-fuji bg-white/75 dark:bg-[#11182D]/75 border-b border-slate-200/80 dark:border-[#27345A]">
      <div className="mx-auto max-w-6xl px-3 sm:px-5 h-14 flex items-center justify-between gap-2">
        <NavLink
          to="/"
          className="inline-flex items-center gap-2.5 shrink-0"
          aria-label="Ke beranda zuna JFT"
        >
          <span className="hanko-seal w-8 h-8 rounded-lg text-base font-bold inline-flex items-center justify-center">
            実
          </span>
          <span className="leading-none">
            <span className="block font-extrabold text-sm sm:text-base tracking-tight text-slate-900 dark:text-slate-50">
              zuna <span className="text-[#C9352B] dark:text-[#EF5A4E]">JFT</span>
            </span>
            <span className="hidden sm:block text-[9px] font-bold tracking-[0.2em] uppercase text-slate-500 dark:text-[#A6B0CE]">
              富士 · A1 → A2 + SSW
            </span>
          </span>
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
                return `whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[13px] font-bold transition-all ${
                  active
                    ? 'bg-[#C9352B] text-white shadow-sm'
                    : 'text-slate-600 dark:text-[#A6B0CE] hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-[#192340]'
                }`;
              }}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#27345A] bg-white/80 dark:bg-[#192340] text-slate-700 dark:text-slate-200 hover:border-[#C9352B] transition-colors"
            aria-label={isDarkActive ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
          >
            {isDarkActive ? (
              <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="h-9 inline-flex items-center gap-1.5 px-3 rounded-xl border border-slate-200 dark:border-[#27345A] bg-white/80 dark:bg-[#192340] text-slate-700 dark:text-slate-200 hover:border-[#C9352B] transition-colors text-xs font-bold"
            aria-label="Buka pengaturan"
          >
            <Settings className="w-3.5 h-3.5 text-[#C9352B] dark:text-[#EF5A4E]" aria-hidden="true" />
            <span className="hidden sm:inline">Tema</span>
          </button>
        </div>
      </div>

      {/* Mobile/tablet nav */}
      <nav
        aria-label="Navigasi seluler"
        className="lg:hidden grid grid-cols-7 border-t border-slate-200/70 dark:border-[#27345A] bg-white/90 dark:bg-[#11182D]/95"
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
              return `min-h-[46px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
                active
                  ? 'text-[#C9352B] dark:text-[#EF5A4E] bg-[#C9352B]/10'
                  : 'text-slate-500 dark:text-[#A6B0CE]'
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
