import { Product } from '../types';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard = ({ product, index }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-white/10 dark:bg-white/5 backdrop-blur-lg rounded-2xl p-5 border border-cyan-200/30 dark:border-cyan-400/20 hover:border-cyan-300/50 dark:hover:border-cyan-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.02] group"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 truncate">
            {product.name}
          </h3>
          <p className="text-cyan-600 dark:text-cyan-400 font-medium text-xs">
            {product.price}
          </p>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div>
          <span className="text-gray-500 dark:text-gray-400">Kandungan:</span>
          <p className="text-gray-700 dark:text-gray-300 font-medium">{product.ingredients}</p>
        </div>
        <div>
          <span className="text-gray-500 dark:text-gray-400">Tipe Kulit:</span>
          <p className="text-gray-700 dark:text-gray-300 font-medium">{product.skinType}</p>
        </div>
        <div>
          <span className="text-gray-500 dark:text-gray-400">Penggunaan:</span>
          <p className="text-gray-700 dark:text-gray-300 font-medium">{product.usage}</p>
        </div>
      </div>
    </motion.div>
  );
};
