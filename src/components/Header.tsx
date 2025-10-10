import { motion } from 'framer-motion';
import { Sun, Moon, Volume2, VolumeX, Sparkles, TestTube, Languages, UserCog } from 'lucide-react';
import { Theme, Language } from '../types';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  isSpeaking: boolean;
  onToggleSpeaker: () => void;
  isTestMode: boolean;
  onToggleTestMode: () => void;
  language: Language;
  onToggleLanguage: () => void;
  onOpenProfile: () => void;
  hasProfileData: boolean;
}

export const Header = ({
  theme,
  onToggleTheme,
  isSpeaking,
  onToggleSpeaker,
  isTestMode,
  onToggleTestMode,
  language,
  onToggleLanguage,
  onOpenProfile,
  hasProfileData,
}: HeaderProps) => {
  return (
    <header className="bg-white/20 dark:bg-white/10 backdrop-blur-lg border-b border-cyan-200/30 dark:border-cyan-400/20 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30"
          >
            <Sparkles className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-lg font-bold bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent"
            >
              CANTIK.AI
            </motion.h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenProfile}
            className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold transition-all border ${
              hasProfileData
                ? 'bg-gradient-to-r from-cyan-500/90 to-blue-500/90 text-white border-transparent shadow-lg shadow-cyan-500/30'
                : 'bg-white/20 dark:bg-white/10 border-cyan-200/40 dark:border-cyan-400/30 text-gray-700 dark:text-gray-300'
            }`}
            title={hasProfileData ? 'Edit skin persona' : 'Setup skin persona'}
          >
            <UserCog className="w-3.5 h-3.5" />
            {hasProfileData ? (language === 'id' ? 'Persona' : 'Persona') : (language === 'id' ? 'Atur Profil' : 'Set Profile')}
            {!hasProfileData && (
              <span className="ml-1 inline-flex h-1.5 w-1.5 rounded-full bg-cyan-500" />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleLanguage}
            className="px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold transition-all bg-white/20 dark:bg-white/10 border border-cyan-200/40 dark:border-cyan-400/30 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-white/15"
            title="Toggle Language"
          >
            <Languages className="w-3.5 h-3.5" />
            {language.toUpperCase()}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleTestMode}
            className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-medium transition-all ${
              isTestMode
                ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                : 'bg-white/20 dark:bg-white/10 border border-cyan-200/40 dark:border-cyan-400/30 text-gray-700 dark:text-gray-300'
            }`}
            title={isTestMode ? 'Test Mode' : 'Production Mode'}
          >
            <TestTube className="w-3.5 h-3.5" />
            {isTestMode ? 'Test' : 'Prod'}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleSpeaker}
            className="w-9 h-9 rounded-full bg-white/20 dark:bg-white/10 border border-cyan-200/40 dark:border-cyan-400/30 hover:bg-white/30 dark:hover:bg-white/15 hover:border-cyan-300/60 dark:hover:border-cyan-400/50 flex items-center justify-center transition-all"
            title={isSpeaking ? 'Mute' : 'Unmute'}
          >
            {isSpeaking ? (
              <Volume2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-full bg-white/20 dark:bg-white/10 border border-cyan-200/40 dark:border-cyan-400/30 hover:bg-white/30 dark:hover:bg-white/15 hover:border-cyan-300/60 dark:hover:border-cyan-400/50 flex items-center justify-center transition-all"
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            ) : (
              <Sun className="w-4 h-4 text-cyan-400" />
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
};
