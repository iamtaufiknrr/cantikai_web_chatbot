import { useState, useRef, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic, MicOff, Image as ImageIcon, X } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onSendImage: (image: string) => void;
  isListening: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  disabled?: boolean;
}

export const ChatInput = ({
  onSendMessage,
  onSendImage,
  isListening,
  onStartListening,
  onStopListening,
  disabled,
}: ChatInputProps) => {
  const [input, setInput] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (selectedImage) {
      onSendImage(selectedImage);
      setSelectedImage(null);
      return;
    }

    if (input.trim()) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white/20 dark:bg-white/10 backdrop-blur-lg border-t border-cyan-200/30 dark:border-cyan-400/20 p-4">
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 relative inline-block"
        >
          <img
            src={selectedImage}
            alt="Preview"
            className="h-20 rounded-lg border-2 border-cyan-400/50"
          />
          <button
            onClick={clearImage}
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </motion.div>
      )}

      <div className="flex gap-2 items-end">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          className="hidden"
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || !!selectedImage}
          className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 dark:bg-white/10 border border-cyan-200/40 dark:border-cyan-400/30 hover:bg-white/30 dark:hover:bg-white/15 hover:border-cyan-300/60 dark:hover:border-cyan-400/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all group"
        >
          <ImageIcon className="w-5 h-5 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform" />
        </button>

        <div className="flex-1 relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={selectedImage ? "Kirim foto untuk dianalisis..." : "Ketik pesan..."}
            disabled={disabled || !!selectedImage}
            className="w-full px-4 py-3 pr-12 rounded-2xl bg-white/30 dark:bg-white/10 border border-cyan-200/40 dark:border-cyan-400/30 focus:border-cyan-400/60 dark:focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 resize-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            rows={1}
            style={{ minHeight: '44px', maxHeight: '120px' }}
          />
        </div>

        <button
          onClick={isListening ? onStopListening : onStartListening}
          disabled={disabled}
          className={`flex-shrink-0 w-10 h-10 rounded-full border transition-all flex items-center justify-center group ${
            isListening
              ? 'bg-red-500 border-red-400 animate-pulse'
              : 'bg-white/20 dark:bg-white/10 border-cyan-200/40 dark:border-cyan-400/30 hover:bg-white/30 dark:hover:bg-white/15 hover:border-cyan-300/60 dark:hover:border-cyan-400/50'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isListening ? (
            <MicOff className="w-5 h-5 text-white" />
          ) : (
            <Mic className="w-5 h-5 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform" />
          )}
        </button>

        <motion.button
          onClick={handleSend}
          disabled={disabled || (!input.trim() && !selectedImage)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed flex items-center justify-center transition-all shadow-lg shadow-cyan-500/30"
        >
          <Send className="w-5 h-5 text-white" />
        </motion.button>
      </div>
    </div>
  );
};
