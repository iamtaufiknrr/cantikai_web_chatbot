import { motion } from 'framer-motion';
import { Stars } from 'lucide-react';

interface HolographicHighlightsProps {
  highlights: string[];
}

export const HolographicHighlights = ({ highlights }: HolographicHighlightsProps) => {
  if (!highlights.length) {
    return null;
  }

  const palettes = [
    'from-cyan-400/40 via-transparent to-blue-500/20',
    'from-blue-400/40 via-transparent to-indigo-500/20',
    'from-teal-400/40 via-transparent to-cyan-500/20',
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {highlights.slice(0, 6).map((item, index) => (
        <motion.div
          key={`${item}-${index}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className={`relative overflow-hidden rounded-2xl border border-cyan-200/40 dark:border-cyan-500/30 bg-white/75 dark:bg-slate-900/70 px-4 py-3 shadow-[0_12px_30px_rgba(56,189,248,0.18)] backdrop-blur-xl`}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${palettes[index % palettes.length]}`} />
          <div className="relative flex items-start gap-3">
            <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border border-cyan-200/40 bg-white/70 dark:bg-slate-900/60">
              <Stars className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
            </div>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
              {item}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
