import { motion } from 'framer-motion';
import { Camera, ShoppingBag, Sparkles, FlaskConical, Phone } from 'lucide-react';

interface QuickRepliesProps {
  onSelect: (action: string) => void;
}

const quickReplies = [
  { id: '1', label: 'Analisis Kulit Lewat Foto', icon: Camera, action: 'analyze_skin' },
  { id: '2', label: 'Rekomendasi Produk', icon: ShoppingBag, action: 'recommend_products' },
  { id: '3', label: 'Simulasi Perawatan', icon: Sparkles, action: 'simulate_care' },
  { id: '4', label: 'Tanya Kandungan Bahan', icon: FlaskConical, action: 'ask_ingredients' },
  { id: '5', label: 'Hubungi Ahli', icon: Phone, action: 'contact_expert' },
];

export const QuickReplies = ({ onSelect }: QuickRepliesProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap gap-2 mb-4"
    >
      {quickReplies.map((reply, index) => {
        const Icon = reply.icon;
        return (
          <motion.button
            key={reply.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(reply.action)}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 dark:bg-white/10 backdrop-blur-sm rounded-full border border-cyan-200/40 dark:border-cyan-400/30 hover:border-cyan-300/60 dark:hover:border-cyan-400/50 hover:bg-white/30 dark:hover:bg-white/15 transition-all text-sm font-medium text-gray-800 dark:text-gray-200 group"
          >
            <Icon className="w-4 h-4 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform" />
            {reply.label}
          </motion.button>
        );
      })}
    </motion.div>
  );
};
