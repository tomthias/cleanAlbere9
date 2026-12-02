
import React from 'react';
import { Person } from '../types';
import * as LucideIcons from 'lucide-react';
import { UserProfile } from '../services/supabaseSync';
import { getNow } from '../services/calendarLogic';

interface AreaCardProps {
  id: string;
  label: string;
  iconName: string;
  assignee: Person;
  isDone: boolean;
  onToggle: () => void;
  isHighlighted: boolean;
  isOverdue: boolean;
  isUrgent?: boolean; // scadenza vicina, non fatto, ed è il compito dell'utente corrente
  startDate: Date;
  endDate: Date;
  lang: 'it' | 'en';
  customColor?: string;
  userProfile?: UserProfile;
}

export const areaSubTasks: Record<string, { it: string[], en: string[] }> = {
  cucina: {
    it: ["Piani di lavoro", "Pulire lavandino", "Fai la lavastoviglie / togli le posate", "Tavolo", "Scopa e straccio"],
    en: ["Countertops", "Clean sink", "Dishwasher / Cutlery", "Table", "Mop and broom"]
  },
  cestino: {
    it: ["Butta Umido", "Butta Plastica/Imballaggi", "Butta Carta", "Butta Indifferenziato", "Butta Vetro"],
    en: ["Organic waste", "Plastic/Packaging", "Paper", "General waste", "Glass"]
  },
  bagno1: {
    it: ["Sanitari", "Swiffer", "Straccio"],
    en: ["Sanitaryware", "Swiffer", "Mop"]
  },
  bagno2: {
    it: ["Sanitari", "Swiffer", "Straccio"],
    en: ["Sanitaryware", "Swiffer", "Mop"]
  },
  ingressoLavanderia: {
    it: ["Scopa", "Swiffer", "Straccio"],
    en: ["Broom", "Swiffer", "Mop"]
  }
};

const AreaCard: React.FC<AreaCardProps> = ({
  id,
  label,
  iconName,
  assignee,
  isDone,
  onToggle,
  isHighlighted,
  isOverdue,
  isUrgent = false,
  endDate,
  lang,
  customColor,
  userProfile
}) => {
  // @ts-ignore
  const IconComponent = LucideIcons[iconName] || LucideIcons.HelpCircle;

  const getTheme = (color: string = 'slate') => {
    return {
      text: `text-${color}-600 dark:text-${color}-400`,
      bg: `bg-${color}-50 dark:bg-${color}-900/20`,
      border: `border-${color}-100 dark:border-${color}-800/30`,
    };
  };

  const theme = getTheme(customColor);

  const labels = {
    it: { overdue: "Ritardo", ongoing: "In corso", dueSoon: "Scade", hoursLeft: "h" },
    en: { overdue: "Overdue", ongoing: "Ongoing", dueSoon: "Due in", hoursLeft: "h" }
  }[lang];

  const hoursLeft = Math.max(1, Math.ceil((endDate.getTime() - getNow().getTime()) / 3_600_000));

  return (
    <div className={`relative h-full transition-transform duration-500 ${isUrgent ? 'scale-[1.03]' : ''}`}>
      {isUrgent && (
        <>
          {/* Alone rosso sfocato che ruota dietro la card */}
          <div aria-hidden className="urgent-glow urgent-glow-blur absolute -inset-1 rounded-[2.75rem] pointer-events-none" />
          {/* Bordo rosso netto che ruota */}
          <div aria-hidden className="urgent-glow absolute -inset-[3px] rounded-[2.65rem] pointer-events-none" />
        </>
      )}
    <div
      className={`group relative h-full flex flex-col p-6 rounded-[2.5rem] border-[3px] transition-all duration-500 cursor-pointer select-none
        ${isDone
          ? 'bg-slate-50 border-slate-200 opacity-60 grayscale-[0.5] dark:bg-slate-900/50 dark:border-slate-800'
          : isUrgent
            ? 'bg-white border-red-100 dark:bg-slate-900 dark:border-red-950'
          : isOverdue
            ? 'bg-white border-orange-200 shadow-2xl shadow-orange-100 scale-[1.03] dark:bg-slate-900 dark:border-orange-500/30 dark:shadow-orange-950/20'
            : isHighlighted
              ? 'bg-white border-indigo-200 shadow-2xl shadow-indigo-100 scale-[1.03] dark:bg-slate-900 dark:border-indigo-500/30 dark:shadow-indigo-950/20'
              : 'bg-white border-slate-100 hover:border-indigo-100 hover:shadow-xl shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:hover:border-indigo-500/30 dark:shadow-none'
        }`}
    >
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-3 items-center">
          <div className={`p-4 rounded-2xl transition-transform duration-500 ${isDone ? 'bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-500' : isUrgent ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : isOverdue ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'}`}>
            <IconComponent size={28} strokeWidth={2.2} />
          </div>
        </div>

        {isDone ? (
          <div
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="group/check bg-emerald-500 text-white rounded-full p-2 shadow-lg shadow-emerald-200 ring-4 ring-emerald-50 dark:ring-emerald-950/30 transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <LucideIcons.Check size={18} strokeWidth={4} />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {isUrgent ? (
              <div className="flex items-center gap-1.5 bg-red-600 text-white rounded-full px-4 py-1.5 text-[11px] font-black uppercase tracking-tighter shadow-lg shadow-red-200 dark:shadow-none">
                <LucideIcons.AlarmClock size={14} />
                <span>{labels.dueSoon} {hoursLeft}{labels.hoursLeft}</span>
              </div>
            ) : isOverdue ? (
              <div className="flex items-center gap-1.5 bg-orange-600 text-white rounded-full px-4 py-1.5 text-[11px] font-black uppercase tracking-tighter shadow-lg shadow-orange-200 dark:shadow-none">
                <LucideIcons.AlertCircle size={14} />
                <span>{labels.overdue}</span>
              </div>
            ) : isHighlighted && (
              <div className="bg-indigo-600 text-white rounded-full px-4 py-1.5 text-[11px] font-black uppercase tracking-tighter shadow-lg shadow-indigo-200 dark:shadow-none">
                {labels.ongoing}
              </div>
            )}

            {/* Quick Action Checkbox */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                onToggle();
              }}
              className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center text-transparent hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-500 transition-all cursor-pointer active:scale-90"
            >
              <LucideIcons.Check size={20} strokeWidth={4} />
            </div>
          </div>
        )}
      </div>

      <div className="mb-4">
        <h3 className={`text-4xl font-black tracking-tighter transition-all duration-300 ${isDone ? 'text-slate-400 line-through decoration-4 dark:text-slate-600' : 'text-slate-900 dark:text-white'}`}>
          {label}
        </h3>
      </div>

      <div className="mt-auto pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {userProfile?.avatar && userProfile.avatar !== '👤' && (
            <span className="text-lg">{userProfile.avatar}</span>
          )}
          <span className={`text-[11px] font-black ${theme.text}`}>
            {(userProfile?.displayName || assignee).toUpperCase()}
          </span>
        </div>
        <div className={`text-xl font-black transition-transform group-hover:translate-x-1 ${isDone ? 'text-slate-300 dark:text-slate-700' : 'text-indigo-600/80 dark:text-indigo-400'}`}>
          →
        </div>
      </div>
    </div>
    </div>
  );
};

export default AreaCard;
