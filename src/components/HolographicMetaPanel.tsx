import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Tag } from 'lucide-react';
import { Language, MessageMetadata } from '../types';

interface HolographicMetaPanelProps {
  metadata: MessageMetadata;
  language: Language;
}

const formatConfidence = (confidence?: number) => {
  if (confidence === undefined || confidence === null) {
    return null;
  }

  const numeric = confidence <= 1 ? confidence * 100 : confidence;
  const clamped = Math.min(100, Math.max(0, Math.round(numeric)));
  return clamped;
};

export const HolographicMetaPanel = ({ metadata, language }: HolographicMetaPanelProps) => {
  const confidence = formatConfidence(metadata.confidence);
  const tags = metadata.tags?.filter(Boolean) ?? [];
  const recommendation = metadata.recommendationType;

  if (confidence === null && tags.length === 0 && !recommendation) {
    return null;
  }

  const confidenceLabel = language === 'id' ? 'Keyakinan AI' : 'AI Confidence';
  const recommendationLabel = language === 'id' ? 'Tipe Rekomendasi' : 'Recommendation Type';
  const tagsLabel = language === 'id' ? 'Fokus Analisis' : 'Analysis Focus';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl border border-cyan-200/40 dark:border-cyan-500/30 bg-gradient-to-br from-white/70 via-cyan-50/40 to-blue-100/20 dark:from-slate-900/70 dark:via-cyan-950/40 dark:to-blue-950/30 p-5 backdrop-blur-xl"
    >
      <div className="absolute inset-0 pointer-events-none opacity-70" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(34,211,238,0.25), transparent 55%), radial-gradient(circle at 80% 0%, rgba(14,165,233,0.2), transparent 60%)' }} />
      <div className="relative grid gap-4 sm:grid-cols-[200px_1fr]">
        {confidence !== null && (
          <div className="flex items-center gap-4 rounded-2xl border border-cyan-200/40 dark:border-cyan-500/30 bg-white/60 dark:bg-slate-900/60 p-4 shadow-lg shadow-cyan-500/10">
            <div className="relative h-20 w-20 flex-shrink-0">
              <div
                className="absolute inset-0 rounded-full border border-cyan-200/50 dark:border-cyan-700/40"
                style={{
                  background: `conic-gradient(from 135deg at 50% 50%, rgba(34,211,238,0.85) ${confidence}%, rgba(148,163,184,0.2) ${confidence}%)`,
                  boxShadow: '0 0 25px rgba(56,189,248,0.35)',
                }}
              />
              <div className="relative flex h-full w-full items-center justify-center rounded-full bg-white/85 dark:bg-slate-950/80">
                <ShieldCheck className="h-6 w-6 text-cyan-500" />
              </div>
              <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold text-slate-800 dark:text-slate-100">
                {confidence}%
              </span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-500/70">cantik.ai</p>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{confidenceLabel}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Kepercayaan sistem terhadap hasil.' : 'System confidence in the result.'}
              </p>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {recommendation && (
            <div className="flex items-center gap-3 rounded-2xl border border-cyan-200/40 dark:border-cyan-500/30 bg-white/65 dark:bg-slate-900/70 px-4 py-3 shadow-inner shadow-cyan-500/10">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-300/60 bg-cyan-100/40 dark:bg-cyan-500/10">
                <Sparkles className="h-5 w-5 text-cyan-600 dark:text-cyan-300" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-500/70">{recommendationLabel}</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{recommendation}</p>
              </div>
            </div>
          )}

          {tags.length > 0 && (
            <div className="rounded-2xl border border-cyan-200/40 dark:border-cyan-500/30 bg-white/65 dark:bg-slate-900/70 px-4 py-3 shadow-inner shadow-cyan-500/10">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-500/70">
                <Tag className="h-4 w-4 text-cyan-500" />
                {tagsLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 6).map((tag, index) => (
                  <motion.span
                    key={`${tag}-${index}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="rounded-full border border-cyan-300/50 bg-white/70 px-3 py-1 text-xs font-medium text-cyan-700 shadow-sm shadow-cyan-500/30 dark:border-cyan-600/40 dark:bg-cyan-500/10 dark:text-cyan-200"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
