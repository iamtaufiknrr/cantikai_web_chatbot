import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface InfographicCardProps {
  title: string;
  data: {
    label: string;
    value: string | number;
    color?: string;
  }[];
  type?: 'bar' | 'list' | 'grid';
}

export const InfographicCard = ({ title, data, type = 'list' }: InfographicCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative my-4 overflow-hidden rounded-3xl border border-cyan-200/50 dark:border-cyan-400/30 bg-gradient-to-br from-white/85 via-cyan-50/40 to-blue-100/25 p-6 shadow-[0_20px_45px_rgba(14,165,233,0.25)] backdrop-blur-2xl"
    >
      <div className="pointer-events-none absolute inset-0 opacity-80" style={{ backgroundImage: 'radial-gradient(circle at 12% 20%, rgba(165,243,252,0.35), transparent 55%), radial-gradient(circle at 88% 0%, rgba(14,165,233,0.25), transparent 50%), linear-gradient(140deg, rgba(6,182,212,0.12) 0%, rgba(59,130,246,0.08) 40%, transparent 100%)' }} />
      <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute -top-16 right-6 h-32 w-32 rounded-full bg-blue-300/15 blur-3xl" />
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full" />
          {title}
        </h3>
        <a
          href="https://cantik.ai/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors group"
        >
          <span className="font-medium">cantik.ai</span>
          <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      {type === 'bar' && (
        <div className="space-y-3">
          {data.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-1"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
                <span className="font-bold text-gray-900 dark:text-gray-100">{item.value}</span>
              </div>
              <div className="h-2 bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.value}%` }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.8, ease: 'easeOut' }}
                  className={`h-full rounded-full ${item.color || 'bg-gradient-to-r from-cyan-400 to-blue-500'}`}
                  style={{
                    boxShadow: '0 0 10px rgba(34, 211, 238, 0.5)',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {type === 'list' && (
        <div className="space-y-2">
          {data.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-3 bg-white/50 dark:bg-white/5 rounded-xl border border-cyan-100/50 dark:border-cyan-400/20 hover:border-cyan-300/50 dark:hover:border-cyan-400/40 transition-all group"
            >
              <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                {item.label}
              </span>
              <span className="font-bold text-gray-900 dark:text-gray-100">{item.value}</span>
            </motion.div>
          ))}
        </div>
      )}

      {type === 'grid' && (
        <div className="grid grid-cols-2 gap-3">
          {data.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.08 }}
              className="p-4 bg-white/60 dark:bg-white/5 rounded-xl border border-cyan-100/50 dark:border-cyan-400/20 text-center hover:scale-105 transition-transform"
            >
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
                {item.value}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{item.label}</div>
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 pt-3 border-t border-cyan-200/30 dark:border-cyan-400/20"
      >
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          Analisis berbasis AI dari Cantik.ai
        </p>
      </motion.div>
    </motion.div>
  );
};
