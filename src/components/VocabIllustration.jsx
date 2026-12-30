import { useId } from 'react';
import { resolveVocabTheme } from '../lib/vocabIllustrationMap.js';

function SceneArtwork({ id, label }) {
  switch (id) {
    case 'water_drink':
      return (
        <g>
          <path d="M22 19h20l-3 25a4 4 0 0 1-4 3h-6a4 4 0 0 1-4-3l-3-25z" fill="#fff" fillOpacity="0.94" />
          <path d="M24 30c3-2 6 2 9 0s5-1 7 0l-2 13a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2l-2-13z" fill="#38BDF8" />
          <circle cx="29" cy="23" r="1.8" fill="#E0F2FE" />
          <circle cx="36" cy="20" r="1.4" fill="#E0F2FE" />
        </g>
      );
    case 'coffee_tea':
      return (
        <g>
          <path d="M20 28h18v12a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6V28z" fill="#FFFBEB" />
          <path d="M38 30h4a4 4 0 0 1 0 8h-4" fill="none" stroke="#FFFBEB" strokeWidth="3" strokeLinecap="round" />
          <path d="M25 23c0-3 3-3 3-6m6 6c0-3 3-3 3-6" fill="none" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="22" y="30" width="14" height="4" rx="2" fill="#92400E" />
        </g>
      );
    case 'food_meal':
      return (
        <g>
          <path d="M18 33h28a14 14 0 0 1-28 0z" fill="#FFF7ED" />
          <rect x="25" y="45" width="14" height="3" rx="1.5" fill="#FDBA74" />
          <path d="M22 32c1-7 6-11 10-11s9 4 10 11H22z" fill="#FDE68A" />
          <path d="M34 15l12-4m-11 7l12-3" stroke="#FFF7ED" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 'fruit_veg':
      return (
        <g>
          <path d="M32 46V24" stroke="#DCFCE7" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 34c-8-1-12-7-10-13 7 0 11 5 10 13z" fill="#BBF7D0" />
          <path d="M32 28c8-2 12-8 10-14-7 1-11 6-10 14z" fill="#FFF" fillOpacity="0.92" />
          <circle cx="38" cy="40" r="6" fill="#EF4444" stroke="#FEE2E2" strokeWidth="1.8" />
        </g>
      );
    case 'meat_fish':
      return (
        <g>
          <path d="M18 32c6-9 18-9 24 0-6 9-18 9-24 0z" fill="#ECFEFF" />
          <path d="M41 32l7-6v12l-7-6z" fill="#99F6E4" />
          <circle cx="24" cy="30.5" r="1.8" fill="#0F766E" />
          <path d="M29 27c2 3 2 7 0 10" fill="none" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'animal_pet':
      return (
        <g>
          <circle cx="23" cy="24" r="3" fill="#FFFBEB" />
          <circle cx="32" cy="21" r="3" fill="#FFFBEB" />
          <circle cx="41" cy="24" r="3" fill="#FFFBEB" />
          <path d="M22 39c0-6 4.5-10 10-10s10 4 10 10c0 3.5-3 6-10 6s-10-2.5-10-6z" fill="#FEF3C7" />
        </g>
      );
    case 'train_bus':
      return (
        <g>
          <rect x="20" y="16" width="24" height="27" rx="6" fill="#EFF6FF" />
          <rect x="23" y="20" width="18" height="10" rx="2.5" fill="#1D4ED8" />
          <circle cx="26" cy="36" r="2.2" fill="#FACC15" />
          <circle cx="38" cy="36" r="2.2" fill="#FACC15" />
          <path d="M24 44l-4 5m20-5l4 5" stroke="#BFDBFE" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'car_bike':
      return (
        <g>
          <path d="M16 33l4-10h24l4 10v8a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2v-8z" fill="#EFF6FF" />
          <path d="M22 25h20l2 6H20l2-6z" fill="#2563EB" />
          <circle cx="23" cy="43" r="4" fill="#1E293B" stroke="#DBEAFE" strokeWidth="2" />
          <circle cx="41" cy="43" r="4" fill="#1E293B" stroke="#DBEAFE" strokeWidth="2" />
          <rect x="19" y="34" width="5" height="3" rx="1" fill="#FACC15" />
          <rect x="40" y="34" width="5" height="3" rx="1" fill="#FACC15" />
        </g>
      );
    case 'plane_travel':
      return (
        <g>
          <path d="M17 34l30-14-8 15 4 7-5 2-4-6-9-2-3 5-3-1 2-6-4-4z" fill="#F0F9FF" />
          <path d="M16 47h32" stroke="#BAE6FD" strokeWidth="2.2" strokeDasharray="4 3" strokeLinecap="round" />
        </g>
      );
    case 'ship_sea':
      return (
        <g>
          <path d="M24 22h16v11H24z" fill="#F0FDFA" />
          <rect x="29" y="16" width="6" height="6" rx="1" fill="#F59E0B" />
          <path d="M16 33h32l-4 9H20l-4-9z" fill="#CCFBF1" />
          <path d="M14 46c4-2 8 2 12 0s8 2 12 0 8 2 12 0" fill="none" stroke="#99F6E4" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 'home_building':
      return (
        <g>
          <path d="M15 31L32 16l17 15" fill="none" stroke="#F5F3FF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="21" y="29" width="22" height="18" rx="2.5" fill="#EDE9FE" />
          <rect x="29" y="36" width="6" height="11" rx="1" fill="#7C3AED" />
          <rect x="23" y="32" width="4.5" height="4.5" rx="0.8" fill="#A78BFA" />
        </g>
      );
    case 'school_book':
      return (
        <g>
          <path d="M17 20c5 0 11 1.5 15 4 4-2.5 10-4 15-4v22c-5 0-11 1.5-15 4-4-2.5-10-4-15-4V20z" fill="#EEF2FF" />
          <path d="M32 24v22M21 26h7m-7 5h7m8-5h7m-7 5h7" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'medical_health':
      return (
        <g>
          <rect x="19" y="19" width="26" height="26" rx="7" fill="#FFF1F2" />
          <path d="M32 24v16M24 32h16" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'clean_hygiene':
      return (
        <g>
          <circle cx="27" cy="36" r="10" fill="#ECFEFF" fillOpacity="0.95" />
          <circle cx="40" cy="25" r="6" fill="#CFFAFE" />
          <circle cx="21" cy="22" r="3.5" fill="#A5F3FC" />
          <path d="M41 37l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FEF08A" />
        </g>
      );
    case 'body_part':
      return (
        <g>
          <circle cx="32" cy="32" r="14" fill="#FFF1F2" />
          <circle cx="27" cy="29" r="2.2" fill="#BE123C" />
          <circle cx="37" cy="29" r="2.2" fill="#BE123C" />
          <path d="M26.5 36.5c2 2.5 9 2.5 11 0" fill="none" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M19 25c2-5 7-8 13-8s11 3 13 8" fill="none" stroke="#FECDD3" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'safety_work':
      return (
        <g>
          <path d="M19 36c0-8 6-14 13-14s13 6 13 14H19z" fill="#FEF9C3" />
          <rect x="16" y="35" width="32" height="5" rx="2.5" fill="#FFFFFF" />
          <rect x="30" y="19" width="4" height="9" rx="2" fill="#F59E0B" />
        </g>
      );
    case 'factory_tech':
      return (
        <g>
          <rect x="18" y="21" width="28" height="19" rx="3" fill="#F1F5F9" />
          <rect x="21" y="24" width="22" height="12" rx="1.5" fill="#334155" />
          <path d="M33 26l-3 5h3l-1 4 4-5h-3l0-4z" fill="#FACC15" />
          <path d="M15 43h34l-2 4H17l-2-4z" fill="#CBD5E1" />
        </g>
      );
    case 'music_art':
      return (
        <g>
          <path d="M27 40V22l15-3v17" fill="none" stroke="#FDF4FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="40" r="4.5" fill="#FAE8FF" />
          <circle cx="39" cy="36" r="4.5" fill="#FDE047" />
        </g>
      );
    case 'time_clock':
      return (
        <g>
          <circle cx="32" cy="32" r="15" fill="#F0FDFA" />
          <circle cx="32" cy="32" r="12" fill="none" stroke="#0D9488" strokeWidth="2.2" />
          <path d="M32 24v8l5 3" fill="none" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'weather_sky':
      return (
        <g>
          <circle cx="24" cy="24" r="6" fill="#FDE047" />
          <path d="M22 36a7 7 0 0 1 1-14 9 9 0 0 1 17 2 6 6 0 0 1 0 12H22z" fill="#FFFFFF" />
          <path d="M24 41l-2 5m9-5l-2 5m9-5l-2 5" stroke="#BAE6FD" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 'nature_mountain':
      return (
        <g>
          <path d="M14 45L29 20l6 9 5-6 10 22H14z" fill="#DCFCE7" />
          <path d="M25.5 26l3.5-6 3.5 6-2 1.5-1.5-1-1.5 1-2-1.5z" fill="#FFFFFF" />
          <circle cx="44" cy="20" r="3.5" fill="#FDE68A" />
        </g>
      );
    case 'money_shop':
      return (
        <g>
          <circle cx="32" cy="32" r="14" fill="#FEF9C3" />
          <path d="M27 23l5 7 5-7m-5 7v11m-5-6h10m-10 3.5h10" fill="none" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'person_social':
      return (
        <g>
          <circle cx="27" cy="24" r="5.5" fill="#FDF2F8" />
          <path d="M17 45c0-6 4.5-9.5 10-9.5s10 3.5 10 9.5" fill="#FCE7F3" />
          <circle cx="41" cy="26" r="4.2" fill="#FBCFE8" />
          <path d="M35 45c0-4.5 2.5-7 6-7s6 2.5 6 7" fill="#F9A8D4" />
        </g>
      );
    case 'speech_comm':
      return (
        <g>
          <path d="M18 20h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H30l-8 6v-6h-4a4 4 0 0 1-4-4V24a4 4 0 0 1 4-4z" fill="#FAF5FF" />
          <circle cx="26" cy="31" r="2" fill="#9333EA" />
          <circle cx="32" cy="31" r="2" fill="#9333EA" />
          <circle cx="38" cy="31" r="2" fill="#9333EA" />
        </g>
      );
    case 'sleep_rest':
      return (
        <g>
          <path d="M36 18a14 14 0 1 0 12 19A11 11 0 0 1 36 18z" fill="#FEF08A" />
          <circle cx="44" cy="21" r="2" fill="#E0E7FF" />
          <circle cx="23" cy="22" r="1.5" fill="#C7D2FE" />
        </g>
      );
    case 'feeling_heart':
      return (
        <path d="M32 46s-13-8.4-13-17.2C19 23.4 23 20 27.5 20c2.7 0 4.5 1.7 4.5 3.4C32 21.7 33.8 20 36.5 20 41 20 45 23.4 45 28.8 45 37.6 32 46 32 46z" fill="#FFF1F2" />
      );
    case 'wear_cloth':
      return (
        <g>
          <path d="M25 19l7 4 7-4 8 6-4 7-4-2v16H25V30l-4 2-4-7 8-6z" fill="#F5F3FF" />
        </g>
      );
    case 'daily_gear':
      return (
        <g>
          <path d="M17 31a15 15 0 0 1 30 0H17z" fill="#CCFBF1" />
          <path d="M32 31v13a3 3 0 0 1-6 0" fill="none" stroke="#F0FDFA" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="15" r="2" fill="#99F6E4" />
        </g>
      );
    case 'direction_move':
      return (
        <g>
          <circle cx="32" cy="32" r="14" fill="#ECFDF5" />
          <path d="M23 32h16m-6-6l6 6-6 6" fill="none" stroke="#059669" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="32" cy="32" r="14" fill="none" stroke="#FEE2E2" strokeWidth="4.2" strokeDasharray="76 12" strokeLinecap="round" />
          {label ? (
            <text x="32" y="37" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF" style={{ fontFamily: 'Noto Serif JP, serif' }}>
              {label}
            </text>
          ) : (
            <circle cx="32" cy="32" r="4" fill="#FFFFFF" fillOpacity="0.9" />
          )}
        </g>
      );
  }
}

export function VocabIllustration({ item, size = 'sm', hideMotif = false, showLabel = false, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const theme = resolveVocabTheme(item);
  const rawJp = String(item?.jp || item?.word || item?.char || '語').replace(/^[\s「（(【]+/, '');
  const motifChar = hideMotif ? '' : rawJp.slice(0, 1) || '語';

  const dims =
    size === 'lg'
      ? 'w-16 h-16 rounded-2xl'
      : size === 'md'
      ? 'w-12 h-12 rounded-xl'
      : 'w-11 h-11 rounded-xl';

  return (
    <div className={`inline-flex flex-col items-center gap-1 shrink-0 ${className}`}>
      <div
        className={`${dims} overflow-hidden shadow-sm border border-white/15 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 active:scale-95`}
        title={`Konteks: ${theme.label}`}
      >
        <svg viewBox="0 0 64 64" className="w-full h-full block" role="img" aria-label={`Ilustrasi ${theme.label}`}>
          <defs>
            <linearGradient id={`g-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={theme.bg[0]} />
              <stop offset="100%" stopColor={theme.bg[1]} />
            </linearGradient>
          </defs>
          <rect width="64" height="64" fill={`url(#g-${uid})`} />
          <circle cx="52" cy="12" r="16" fill={theme.ring} fillOpacity="0.2" />
          <SceneArtwork id={theme.id} label={motifChar} />
        </svg>
      </div>
      {showLabel && (
        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 text-center leading-tight max-w-[120px]">
          {theme.label}
        </span>
      )}
    </div>
  );
}
