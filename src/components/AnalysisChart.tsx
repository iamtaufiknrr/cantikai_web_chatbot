import { motion } from 'framer-motion';
import { AnalysisParameter } from '../types';

interface AnalysisChartProps {
  analysis: AnalysisParameter[];
}

const calculateOverallScore = (analysis: AnalysisParameter[]): number => {
  if (!analysis.length) {
    return 0;
  }

  const ratioSum = analysis.reduce((sum, param) => sum + param.value / param.maxValue, 0);
  return Math.round((ratioSum / analysis.length) * 100);
};

export const AnalysisChart = ({ analysis }: AnalysisChartProps) => {
  const overallScore = calculateOverallScore(analysis);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-cyan-200/40 dark:border-cyan-500/30 bg-gradient-to-br from-white/75 via-cyan-50/40 to-blue-100/20 p-6 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 opacity-80" style={{ backgroundImage: 'radial-gradient(circle at 25% 15%, rgba(165,243,252,0.35), transparent 60%), radial-gradient(circle at 85% 0%, rgba(14,165,233,0.25), transparent 55%), linear-gradient(135deg, rgba(56,189,248,0.12) 0%, rgba(165,243,252,0.05) 35%, transparent 100%)' }} />

      <div className="relative flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-500/70">cantik.ai</p>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Hasil Analisis Kulit</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Insight biometrik dalam visualisasi holografik.
            </p>
          </div>
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-200/50 bg-white/75 dark:bg-slate-900/60 shadow-[0_18px_40px_rgba(14,165,233,0.25)]">
            <div
              className="absolute inset-2 rounded-full border border-cyan-200/60"
              style={{
                background: `conic-gradient(from 135deg at 50% 50%, rgba(12,178,222,0.85) ${overallScore}%, rgba(148,163,184,0.2) ${overallScore}%)`,
              }}
            />
            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-white/90 dark:bg-slate-950/80 text-lg font-semibold text-slate-800 dark:text-slate-100">
              {overallScore}%
            </div>
          </div>
        </div>

        <div className="space-y-5">
          {analysis.map((param, index) => {
            const percentage = Math.round((param.value / param.maxValue) * 100);

            return (
              <div key={`${param.parameter}-${index}`} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {param.parameter}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.4em] text-cyan-500/70">
                      {percentage}% of optimal
                    </p>
                  </div>
                  <span className="text-sm font-bold text-cyan-600 dark:text-cyan-300">
                    {param.value}/{param.maxValue}
                  </span>
                </div>
                <div className="relative h-3 overflow-hidden rounded-full bg-slate-200/40 dark:bg-slate-800/60">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ delay: index * 0.08, duration: 0.85, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600"
                    style={{ boxShadow: '0 0 22px rgba(56,189,248,0.55)' }}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.45),transparent_55%)]" />
                  </motion.div>
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0)_100%)] mix-blend-screen" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
