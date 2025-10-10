import { AnimatePresence, motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Camera, ShoppingBag, Sparkles, FlaskConical, Stethoscope, X } from 'lucide-react';
import { Language } from '../types';

interface QuickRepliesOverlayProps {
  onSelect: (action: string) => void;
  onClose: () => void;
  isVisible: boolean;
  language: Language;
}

const quickRepliesData: Record<
  Language,
  Array<{ id: string; label: string; action: string; icon: LucideIcon }>
> = {
  id: [
    { id: 'analyze_skin', label: 'Analisis Kulit Lewat Foto', action: 'analyze_skin', icon: Camera },
    { id: 'recommend_products', label: 'Rekomendasi Produk', action: 'recommend_products', icon: ShoppingBag },
    { id: 'simulate_care', label: 'Simulasi Perawatan', action: 'simulate_care', icon: Sparkles },
    { id: 'ask_ingredients', label: 'Tanya Kandungan Bahan', action: 'ask_ingredients', icon: FlaskConical },
    { id: 'contact_expert', label: 'Hubungi Ahli', action: 'contact_expert', icon: Stethoscope },
  ],
  en: [
    { id: 'analyze_skin', label: 'Skin Analysis via Photo', action: 'analyze_skin', icon: Camera },
    { id: 'recommend_products', label: 'Product Recommendations', action: 'recommend_products', icon: ShoppingBag },
    { id: 'simulate_care', label: 'Treatment Simulation', action: 'simulate_care', icon: Sparkles },
    { id: 'ask_ingredients', label: 'Ask About Ingredients', action: 'ask_ingredients', icon: FlaskConical },
    { id: 'contact_expert', label: 'Contact Expert', action: 'contact_expert', icon: Stethoscope },
  ],
};

export const QuickRepliesOverlay = ({ onSelect, onClose, isVisible, language }: QuickRepliesOverlayProps) => {
  const quickReplies = quickRepliesData[language];
  const title = language === 'id' ? 'Mulai Cepat' : 'Quick Actions';
  const subtitle =
    language === 'id'
      ? 'Pilih layanan utama cantik.ai'
      : 'Pick a primary cantik.ai service';

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="fixed bottom-28 left-1/2 z-50 w-[92%] max-w-xl -translate-x-1/2"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-cyan-200/60 bg-white/90 p-6 shadow-[0_28px_60px_rgba(14,165,233,0.28)] backdrop-blur-2xl dark:border-cyan-500/30 dark:bg-slate-950/85">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-200/50 bg-white/80 text-cyan-600 transition-all hover:border-cyan-300/80 hover:text-cyan-500 dark:border-cyan-500/30 dark:bg-slate-900/70 dark:text-cyan-200"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-500/80">
                  <Sparkles className="h-4 w-4" /> cantik.ai
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
              </div>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {quickReplies.map((reply, index) => {
                  const Icon = reply.icon;
                  return (
                    <motion.button
                      key={reply.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        onSelect(reply.action);
                        onClose();
                      }}
                      className="inline-flex min-w-[180px] items-center gap-2 rounded-full border border-cyan-300/60 bg-white/85 px-4 py-2 text-sm font-semibold text-cyan-700 shadow-[0_12px_28px_rgba(14,165,233,0.22)] transition-all hover:border-cyan-400/80 hover:text-cyan-800 dark:border-cyan-500/40 dark:bg-slate-900/70 dark:text-cyan-200"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-200/70 bg-cyan-50 text-cyan-500 dark:border-cyan-500/40 dark:bg-cyan-500/10 dark:text-cyan-200">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      {reply.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
