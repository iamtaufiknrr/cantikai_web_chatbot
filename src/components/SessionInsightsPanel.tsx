import { motion } from 'framer-motion';
import { Activity, Boxes, BrainCircuit, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Language, Message, UserProfile } from '../types';

interface SessionInsightsPanelProps {
  messages: Message[];
  profile: UserProfile;
  language: Language;
}

const formatPercentage = (value: number) => `${Math.round(value)}%`;

export const SessionInsightsPanel = ({ messages, profile, language }: SessionInsightsPanelProps) => {
  const assistantMessages = messages.filter((message) => message.role === 'assistant');

  const productCount = assistantMessages.reduce((total, message) => {
    return total + (message.metadata?.products?.length ?? 0);
  }, 0);

  const confidenceValues = assistantMessages
    .map((message) => message.metadata?.confidence)
    .filter((value): value is number => typeof value === 'number');

  const averageConfidence = confidenceValues.length
    ? confidenceValues.reduce((sum, value) => sum + value, 0) / confidenceValues.length
    : undefined;

  const uniqueTags = Array.from(
    new Set(assistantMessages.flatMap((message) => message.metadata?.tags ?? []).filter(Boolean))
  );

  const uniqueHighlights = Array.from(
    new Set(assistantMessages.flatMap((message) => message.metadata?.highlights ?? []).filter(Boolean))
  );

  const concernCoverage = (() => {
    if (!profile.concerns.length) return undefined;
    const content = assistantMessages.map((message) => message.content.toLowerCase()).join(' ');
    const matched = profile.concerns.filter((concern) => content.includes(concern.toLowerCase()));
    return {
      matched,
      ratio: Math.min(1, matched.length / profile.concerns.length),
    };
  })();

  const headline = language === 'id' ? 'Wawasan Sesi Langsung' : 'Live Session Insights';
  const productLabel = language === 'id' ? 'Produk Direkomendasikan' : 'Products Recommended';
  const confidenceLabel = language === 'id' ? 'Kepercayaan AI' : 'AI Confidence';
  const focusLabel = language === 'id' ? 'Kecocokan Fokus' : 'Focus Alignment';
  const focusDesc =
    language === 'id'
      ? 'Kecocokan rekomendasi dengan fokus perawatanmu.'
      : 'How closely recommendations match your focus areas.';
  const tagsLabel = language === 'id' ? 'Tag Analisis' : 'Analysis Tags';
  const highlightsLabel = language === 'id' ? 'Sorotan AI' : 'AI Highlights';
  const noHighlights =
    language === 'id' ? 'Belum ada sorotan dari AI untuk sesi ini.' : 'No AI highlights captured yet.';

  if (assistantMessages.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-cyan-200/40 bg-white/85 p-4 shadow-[0_14px_32px_rgba(14,165,233,0.16)] backdrop-blur-xl dark:border-cyan-500/30 dark:bg-slate-950/70 md:rounded-3xl md:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-cyan-500/70">cantik.ai</p>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 md:text-lg">{headline}</h3>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        <div className="rounded-2xl border border-cyan-200/40 bg-white/80 p-4 dark:border-cyan-500/30 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-500/70">{productLabel}</span>
            <Boxes className="h-4 w-4 text-cyan-500" />
          </div>
          <p className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100 md:text-2xl">{productCount}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {language === 'id' ? 'Produk terkurasi sepanjang sesi ini.' : 'Curated products across this session.'}
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-200/40 bg-white/80 p-4 dark:border-cyan-500/30 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-500/70">{confidenceLabel}</span>
            <BrainCircuit className="h-4 w-4 text-cyan-500" />
          </div>
          <p className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100 md:text-2xl">
            {averageConfidence !== undefined
              ? formatPercentage(averageConfidence <= 1 ? averageConfidence * 100 : averageConfidence)
              : '—'}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {language === 'id'
              ? 'Rata-rata keyakinan dari AI terhadap rekomendasi.'
              : 'Average confidence the AI has in its suggestions.'}
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-200/40 bg-white/80 p-4 dark:border-cyan-500/30 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-500/70">{focusLabel}</span>
            {(concernCoverage?.ratio ?? 0) > 0.6 ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-500" />
            )}
          </div>
          <p className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100 md:text-2xl">
            {concernCoverage ? formatPercentage(concernCoverage.ratio * 100) : '—'}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{focusDesc}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-cyan-200/40 bg-white/80 p-4 dark:border-cyan-500/30 dark:bg-slate-900/70">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500/70">{tagsLabel}</span>
            <Activity className="h-4 w-4 text-cyan-500" />
          </div>
          {uniqueTags.length ? (
            <div className="flex flex-wrap gap-1.5">
              {uniqueTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-cyan-200/60 bg-white/80 px-2 py-1 text-[10px] font-semibold text-slate-600 shadow-sm dark:border-cyan-500/30 dark:bg-slate-900/60 dark:text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'id' ? 'Belum ada tag analisis yang dihasilkan.' : 'No analysis tags captured yet.'}
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-cyan-200/40 bg-white/80 p-4 dark:border-cyan-500/30 dark:bg-slate-900/70">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500/70">{highlightsLabel}</span>
          </div>
          {uniqueHighlights.length ? (
            <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
              {uniqueHighlights.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-1.5">
                  <span className="mt-0.5 inline-block h-1.5 w-1.5 rounded-full bg-cyan-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{noHighlights}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
