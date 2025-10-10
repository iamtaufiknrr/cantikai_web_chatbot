import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Camera, ShoppingBag, Sparkles, FlaskConical, Stethoscope } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../hooks/useLanguage';

interface ServiceSelectorProps {
  onSelect: (action: string) => void;
  language: Language;
  disabled?: boolean;
}

const SERVICE_OPTIONS: Array<{ action: string; icon: LucideIcon }> = [
  { action: 'analyze_skin', icon: Camera },
  { action: 'recommend_products', icon: ShoppingBag },
  { action: 'simulate_care', icon: Sparkles },
  { action: 'ask_ingredients', icon: FlaskConical },
  { action: 'contact_expert', icon: Stethoscope },
];

export const ServiceSelector = ({ onSelect, language, disabled }: ServiceSelectorProps) => {
  const labels = translations[language].quickReplies as Record<string, string>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pointer-events-auto"
    >
      <div className="flex flex-wrap justify-center gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-nowrap">
        {SERVICE_OPTIONS.map(({ action, icon: Icon }, index) => {
          const label = labels[action] || action;
          return (
            <motion.button
              key={action}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(action)}
              whileHover={{ scale: disabled ? 1 : 1.04, y: disabled ? 0 : -1 }}
              whileTap={{ scale: disabled ? 1 : 0.96 }}
              transition={{ delay: index * 0.03 }}
              className={`group inline-flex items-center gap-1 rounded-full border border-cyan-300/60 dark:border-cyan-500/30 bg-white dark:bg-slate-900/80 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-100 shadow-[0_5px_14px_rgba(14,165,233,0.15)] transition-all ${
                disabled ? 'opacity-40 cursor-not-allowed' : 'hover:border-cyan-400/80'
              }`}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cyan-300/50 dark:border-cyan-600/40 bg-white/80 dark:bg-slate-900/60">
                <Icon className="h-3 w-3 text-cyan-600 dark:text-cyan-300" />
              </span>
              <span className="whitespace-nowrap">{label}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};
