import { motion } from 'framer-motion';
import { User, Bot, Image as ImageIcon } from 'lucide-react';
import { Message, Language } from '../types';
import { ProductCard } from './ProductCard';
import { AnalysisChart } from './AnalysisChart';
import { InfographicCard } from './InfographicCard';
import { HolographicMetaPanel } from './HolographicMetaPanel';
import { HolographicHighlights } from './HolographicHighlights';

interface ChatBubbleProps {
  message: Message;
  language: Language;
}

export const ChatBubble = ({ message, language }: ChatBubbleProps) => {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-5`}
    >
      <div
        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full shadow-lg shadow-cyan-500/25 ${
          isUser
            ? 'bg-gradient-to-br from-cyan-500/80 via-sky-500/80 to-indigo-500/80'
            : 'bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500'
        }`}
      >
        {isUser ? <User className="h-5 w-5 text-white" /> : <Bot className="h-5 w-5 text-white" />}
      </div>

      <div className={`flex flex-1 flex-col gap-3 ${isUser ? 'items-end' : 'items-start'}`}>
        {message.imageUrl && message.type === 'image' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-sm overflow-hidden rounded-2xl border border-cyan-300/60 bg-white/80 shadow-[0_12px_28px_rgba(14,165,233,0.35)] dark:border-cyan-400/50 dark:bg-slate-900/70"
          >
            <div className="relative">
              <img src={message.imageUrl} alt="Uploaded" className="h-auto w-full" />
              <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-cyan-500/90 px-2 py-1 text-white">
                <ImageIcon className="h-3 w-3" />
                <span className="text-xs font-medium">Uploaded</span>
              </div>
            </div>
          </motion.div>
        )}

        <div
          className={`relative max-w-[78%] rounded-3xl px-4 py-3 shadow-[0_12px_28px_rgba(15,118,110,0.15)] backdrop-blur-lg ${
            isUser
              ? 'border border-cyan-200/60 bg-white/90 text-slate-800 dark:border-cyan-500/40 dark:bg-slate-900/80 dark:text-slate-100'
              : 'border border-cyan-100/60 bg-white/85 text-slate-800 dark:border-cyan-500/30 dark:bg-slate-900/70 dark:text-slate-100'
          }`}
        >
          {!isUser && (
            <div
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-30"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 18% 12%, rgba(103,232,249,0.35), transparent 60%)',
              }}
            />
          )}
          <p className="relative text-[13px] leading-relaxed whitespace-pre-wrap md:text-sm">
            {message.content}
          </p>
          <span
            className={`relative mt-2 block text-[10px] ${
              isUser ? 'text-cyan-600/70 dark:text-cyan-300/70' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {message.timestamp.toLocaleTimeString('id-ID', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>

        {message.metadata?.infographic && (
          <InfographicCard
            title={message.metadata.infographic.title}
            data={message.metadata.infographic.data}
            type={message.metadata.infographic.type}
          />
        )}

        {message.metadata?.analysis && message.metadata.analysis.length > 0 && (
          <AnalysisChart analysis={message.metadata.analysis} />
        )}

        {message.metadata && <HolographicMetaPanel metadata={message.metadata} language={language} />}

        {message.metadata?.highlights && message.metadata.highlights.length > 0 && (
          <HolographicHighlights highlights={message.metadata.highlights} />
        )}

        {message.metadata?.products && message.metadata.products.length > 0 && (
          <div className="w-full space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-500/70">
              {language === 'id' ? 'Rekomendasi Produk' : 'Product Recommendations'}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {message.metadata.products.map((product, index) => (
                <ProductCard key={`${product.name}-${index}`} product={product} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
