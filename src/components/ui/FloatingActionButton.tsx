'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Mic, Camera, PenLine, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';
import { VoiceInput } from './VoiceInput';

export function FloatingActionButton() {
  const { t } = useLanguage();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [showVoiceInput, setShowVoiceInput] = useState(false);

  if (!isAuthenticated) return null;

  const actions = [
    {
      icon: PenLine,
      label: t('fab.write') || '일기 작성',
      onClick: () => router.push('/diary?action=new'),
      color: 'bg-brand-500 hover:bg-brand-600',
    },
    {
      icon: Mic,
      label: t('fab.voice') || '음성 일기',
      onClick: () => setShowVoiceInput(true),
      color: 'bg-purple-500 hover:bg-purple-600',
    },
    {
      icon: Camera,
      label: t('fab.photo') || '사진 일기',
      onClick: () => router.push('/diary?action=new&camera=true'),
      color: 'bg-green-500 hover:bg-green-600',
    },
  ];

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {isOpen && (
            <>
              {actions.map((action, index) => (
                <motion.button
                  key={action.label}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    action.onClick();
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 group`}
                >
                  <span className="px-3 py-1.5 bg-white dark:bg-surface-800 text-surface-700 dark:text-surface-300 text-sm font-medium rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {action.label}
                  </span>
                  <div className={`w-12 h-12 ${action.color} text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110`}>
                    <action.icon className="w-5 h-5" />
                  </div>
                </motion.button>
              ))}
            </>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.95 }}
          className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all ${
            isOpen
              ? 'bg-surface-700 dark:bg-surface-600 rotate-45'
              : 'bg-brand-500 hover:bg-brand-600'
          }`}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Plus className="w-6 h-6 text-white" />
          )}
        </motion.button>
      </div>

      {/* Voice Input Modal */}
      <AnimatePresence>
        {showVoiceInput && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowVoiceInput(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-panel p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
                  {t('voice.title') || '음성으로 일기 작성'}
                </h3>
                <button
                  onClick={() => setShowVoiceInput(false)}
                  className="p-2 hover:bg-surface-100 dark:hover:bg-surface-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-surface-500" />
                </button>
              </div>
              <VoiceInput
                onTranscript={(text) => {
                  router.push(`/diary?action=new&content=${encodeURIComponent(text)}`);
                  setShowVoiceInput(false);
                }}
                className="justify-center"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
