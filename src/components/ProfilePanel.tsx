import { motion } from 'framer-motion';
import { PenSquare, Sparkles, Droplets, Target, AlertCircle } from 'lucide-react';
import { Language, UserProfile } from '../types';

interface ProfilePanelProps {
  profile: UserProfile;
  language: Language;
  hasProfileData: boolean;
  onEdit: () => void;
}

const renderChips = (items: string[], emptyLabel: string) => {
  if (!items.length) {
    return <span className="text-xs text-slate-500 dark:text-slate-400">{emptyLabel}</span>;
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-1 rounded-full border border-cyan-300/40 dark:border-cyan-500/30 bg-white/70 dark:bg-slate-900/70 px-2 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-100 shadow-sm"
        >
          <Sparkles className="h-3 w-3 text-cyan-500" />
          {item}
        </span>
      ))}
    </div>
  );
};

export const ProfilePanel = ({ profile, language, hasProfileData, onEdit }: ProfilePanelProps) => {
  const headline = language === 'id' ? 'Persona Kulit' : 'Skin Persona';
  const ctaLabel = language === 'id' ? 'Lengkapi Profil' : 'Complete Profile';
  const editLabel = language === 'id' ? 'Edit Profil' : 'Edit Profile';
  const emptyConcerns = language === 'id' ? 'Belum ada fokus utama.' : 'No key concerns yet.';
  const emptyGoals = language === 'id' ? 'Belum ada tujuan perawatan.' : 'No care goals yet.';
  const emptySensitivities = language === 'id' ? 'Tidak ada sensitivitas khusus.' : 'No sensitivities noted.';

  const heroMessage = hasProfileData
    ? language === 'id'
      ? 'Analisis dan rekomendasi akan menyesuaikan profilmu secara otomatis.'
      : 'Analysis and recommendations are now tailored to your profile.'
    : language === 'id'
    ? 'Personalisasi rekomendasi dengan mengisi profil kulitmu.'
    : 'Personalize every recommendation by completing your skin profile.';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-cyan-200/40 bg-gradient-to-br from-white/85 via-cyan-50/40 to-blue-100/25 p-4 backdrop-blur-xl shadow-[0_14px_32px_rgba(14,165,233,0.18)] dark:border-cyan-500/30 dark:rounded-3xl dark:shadow-[0_18px_40px_rgba(14,165,233,0.22)] md:rounded-3xl md:p-6"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 10%, rgba(34,211,238,0.22), transparent 55%), radial-gradient(circle at 80% 0%, rgba(14,165,233,0.18), transparent 60%)',
        }}
      />

      <div className="relative flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3 md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-500/70">cantik.ai</p>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 md:text-lg">{headline}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 md:text-sm">{heroMessage}</p>
          </div>
          <button
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200/50 bg-white/85 px-3 py-1.5 text-xs font-semibold text-cyan-700 shadow-sm transition-all hover:border-cyan-400/70 dark:border-cyan-500/30 dark:bg-slate-900/70 dark:text-cyan-300"
          >
            <PenSquare className="h-3.5 w-3.5" />
            {hasProfileData ? editLabel : ctaLabel}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              <Droplets className="h-4 w-4 text-cyan-500" />
              {language === 'id' ? 'Jenis Kulit & Lingkungan' : 'Skin Type & Environment'}
            </div>
            <div className="rounded-2xl border border-cyan-200/40 bg-white/80 px-3 py-3 text-xs text-slate-600 dark:border-cyan-500/30 dark:bg-slate-900/70 dark:text-slate-300 md:text-sm">
              {profile.skinType ? (
                <p className="font-semibold text-slate-700 dark:text-slate-100">
                  {profile.skinType}
                  {profile.environment ? ` · ${profile.environment}` : ''}
                </p>
              ) : (
                <p className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {language === 'id' ? 'Jenis kulit belum ditentukan.' : 'Skin type not set yet.'}
                </p>
              )}
              {profile.notes && (
                <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {profile.notes}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              <Target className="h-4 w-4 text-cyan-500" />
              {language === 'id' ? 'Tujuan & Sensitivitas' : 'Goals & Sensitivities'}
            </div>
            <div className="rounded-2xl border border-cyan-200/40 bg-white/80 px-3 py-3 space-y-3 dark:border-cyan-500/30 dark:bg-slate-900/70">
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-500/70">
                  {language === 'id' ? 'Fokus' : 'Concerns'}
                </p>
                {renderChips(profile.concerns, emptyConcerns)}
              </div>
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-500/70">
                  {language === 'id' ? 'Tujuan' : 'Goals'}
                </p>
                {renderChips(profile.goals, emptyGoals)}
              </div>
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-500/70">
                  {language === 'id' ? 'Sensitivitas' : 'Sensitivities'}
                </p>
                {renderChips(profile.sensitivities, emptySensitivities)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
