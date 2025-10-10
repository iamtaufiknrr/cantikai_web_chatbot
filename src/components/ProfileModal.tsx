import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, RefreshCcw, Save, Sparkles } from 'lucide-react';
import { Language, UserProfile } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  profile: UserProfile;
  language: Language;
  onClose: () => void;
  onSave: (profile: UserProfile) => void;
  onReset: () => void;
}

const SKIN_TYPES = ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'];
const ENVIRONMENTS = ['Tropis / Lembap', 'Kering', 'Berpolusi', 'Ber-AC', 'Laut / Pantai'];
const CONCERNS = ['Acne / Jerawat', 'Hiperpigmentasi', 'Pori Besar', 'Penuaan Dini', 'Kulit Kusam', 'Tekstur Tidak Merata'];
const GOALS = ['Brightening', 'Oil Control', 'Soothing', 'Anti-Aging', 'Hydration Booster', 'Barrier Repair'];
const SENSITIVITIES = ['Fragrance', 'Alcohol', 'Essential Oil', 'Sulfate', 'Paraben', 'Silicone'];

const toggleValue = (list: string[], value: string) => {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
};

const SectionTitle = ({ title, description }: { title: string; description?: string }) => (
  <div className="space-y-0.5">
    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-500/70">{title}</p>
    {description && <p className="text-xs text-slate-500 dark:text-slate-400">{description}</p>}
  </div>
);

const OptionButton = ({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
      isActive
        ? 'border-cyan-400 bg-cyan-100/70 text-cyan-700 shadow-sm shadow-cyan-400/30 dark:border-cyan-400/70 dark:bg-cyan-500/20 dark:text-cyan-200'
        : 'border-cyan-200/40 bg-white/70 text-slate-600 hover:border-cyan-300/70 dark:border-cyan-500/20 dark:bg-slate-900/60 dark:text-slate-300'
    }`}
  >
    {label}
  </button>
);

export const ProfileModal = ({ isOpen, profile, language, onClose, onSave, onReset }: ProfileModalProps) => {
  const [draft, setDraft] = useState<UserProfile>(profile);

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
    }
  }, [isOpen, profile]);

  const handleSave = () => {
    onSave(draft);
    onClose();
  };

  const title = language === 'id' ? 'Persona Kulit & Preferensi' : 'Skin Persona & Preferences';
  const subtitle =
    language === 'id'
      ? 'Profil ini dikirim ke AI untuk menyesuaikan analisis, rekomendasi, dan tindakan lanjutan.'
      : 'This persona is sent with every request so the AI adapts analysis, recommendations, and follow-up actions.';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/40 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 170, damping: 20 }}
            className="relative max-h-[90vh] w-[min(720px,92vw)] overflow-hidden rounded-3xl border border-cyan-200/40 bg-white/90 p-6 shadow-[0_40px_80px_rgba(14,116,144,0.35)] backdrop-blur-2xl dark:border-cyan-500/30 dark:bg-slate-950/85"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.45em] text-cyan-500/70">cantik.ai</p>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
                <p className="mt-1 max-w-xl text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{subtitle}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onReset();
                    setDraft({
                      name: undefined,
                      skinType: undefined,
                      concerns: [],
                      sensitivities: [],
                      goals: [],
                      environment: undefined,
                      notes: undefined,
                    });
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-cyan-200/50 px-3 py-1.5 text-xs font-semibold text-cyan-700 hover:border-cyan-300/70 hover:bg-cyan-50 transition-all dark:border-cyan-500/40 dark:text-cyan-200 dark:hover:border-cyan-400/80 dark:hover:bg-cyan-500/10"
                >
                  <RefreshCcw className="h-3.5 w-3.5" />
                  {language === 'id' ? 'Reset' : 'Reset'}
                </button>
                <button
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/60 bg-white/80 text-slate-500 transition-all hover:border-slate-300 hover:text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid max-h-[60vh] gap-6 overflow-y-auto pr-1">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3">
                  <SectionTitle
                    title={language === 'id' ? 'Identitas' : 'Identity'}
                    description={language === 'id' ? 'Opsional, akan digunakan untuk sapaan personal.' : 'Optional nickname used for personalized greetings.'}
                  />
                  <input
                    value={draft.name ?? ''}
                    onChange={(event) =>
                      setDraft((prev) => ({ ...prev, name: event.target.value || undefined }))
                    }
                    placeholder={language === 'id' ? 'Contoh: Hana' : 'Example: Hana'}
                    className="w-full rounded-2xl border border-cyan-200/40 bg-white/70 px-4 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 dark:border-cyan-500/20 dark:bg-slate-900/60 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-3">
                  <SectionTitle
                    title={language === 'id' ? 'Lingkungan' : 'Environment'}
                    description={language === 'id' ? 'Sesuaikan dengan tempat tinggal atau rutinitasmu.' : 'Match with your living environment or routine.'}
                  />
                  <div className="flex flex-wrap gap-2">
                    {ENVIRONMENTS.map((option) => (
                      <OptionButton
                        key={option}
                        label={option}
                        isActive={draft.environment === option}
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, environment: prev.environment === option ? undefined : option }))
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <SectionTitle
                  title={language === 'id' ? 'Jenis Kulit' : 'Skin Type'}
                  description={language === 'id' ? 'Pilih jenis kulit utama yang paling relevan.' : 'Choose the primary skin type that matches you.'}
                />
                <div className="flex flex-wrap gap-2">
                  {SKIN_TYPES.map((type) => (
                    <OptionButton
                      key={type}
                      label={type}
                      isActive={draft.skinType === type}
                      onClick={() =>
                        setDraft((prev) => ({ ...prev, skinType: prev.skinType === type ? undefined : type }))
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3">
                  <SectionTitle
                    title={language === 'id' ? 'Fokus Perawatan' : 'Key Concerns'}
                    description={language === 'id' ? 'Boleh pilih lebih dari satu.' : 'Pick as many as you like.'}
                  />
                  <div className="flex flex-wrap gap-2">
                    {CONCERNS.map((option) => (
                      <OptionButton
                        key={option}
                        label={option}
                        isActive={draft.concerns.includes(option)}
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, concerns: toggleValue(prev.concerns, option) }))
                        }
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <SectionTitle
                    title={language === 'id' ? 'Tujuan Khusus' : 'Desired Outcomes'}
                    description={language === 'id' ? 'Apa yang ingin dicapai dari regimenmu?' : 'What results are you aiming for?'}
                  />
                  <div className="flex flex-wrap gap-2">
                    {GOALS.map((option) => (
                      <OptionButton
                        key={option}
                        label={option}
                        isActive={draft.goals.includes(option)}
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, goals: toggleValue(prev.goals, option) }))
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <SectionTitle
                  title={language === 'id' ? 'Sensitivitas / Alergi' : 'Sensitivities / Allergies'}
                  description={language === 'id' ? 'Beri tahu bahan yang ingin dihindari.' : 'Tell us which ingredients to avoid.'}
                />
                <div className="flex flex-wrap gap-2">
                  {SENSITIVITIES.map((option) => (
                    <OptionButton
                      key={option}
                      label={option}
                      isActive={draft.sensitivities.includes(option)}
                      onClick={() =>
                        setDraft((prev) => ({ ...prev, sensitivities: toggleValue(prev.sensitivities, option) }))
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <SectionTitle
                  title={language === 'id' ? 'Catatan Tambahan' : 'Additional Notes'}
                  description={
                    language === 'id'
                      ? 'Misal: perawatan dokter yang sedang dijalani, jam tidur, aktivitas outdoor.'
                      : 'Example: on-going dermatology treatments, sleep schedule, outdoor activities.'
                  }
                />
                <textarea
                  value={draft.notes ?? ''}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, notes: event.target.value || undefined }))
                  }
                  rows={3}
                  className="w-full rounded-2xl border border-cyan-200/40 bg-white/70 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 dark:border-cyan-500/20 dark:bg-slate-900/60 dark:text-slate-100"
                  placeholder={language === 'id' ? 'Ceritakan detail penting agar AI makin presisi...' : 'Share anything the AI should know to stay precise...'}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cyan-200/40 pt-4 dark:border-cyan-500/20">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                {language === 'id'
                  ? 'Profil ini otomatis dikirim setiap kali kamu chat.'
                  : 'Your persona travels with every conversation automatically.'}
              </div>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(14,165,233,0.35)] transition-all hover:shadow-[0_16px_40px_rgba(14,165,233,0.45)]"
              >
                <Save className="h-4 w-4" />
                {language === 'id' ? 'Simpan & Terapkan' : 'Save & Apply'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
