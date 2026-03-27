'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Command, CornerDownLeft, ArrowUp, ArrowDown } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function ShortcutsHelp() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleToggle = () => setIsOpen((prev) => !prev);
    window.addEventListener('toggle-shortcuts-help', handleToggle);
    return () => window.removeEventListener('toggle-shortcuts-help', handleToggle);
  }, []);

  useEffect(() => {
    const handleClose = () => setIsOpen(false);
    window.addEventListener('close-modals', handleClose);
    return () => window.removeEventListener('close-modals', handleClose);
  }, []);

  const shortcuts = [
    {
      category: t('shortcuts.navigation') || '네비게이션',
      items: [
        { key: 'Ctrl + D', desc: t('shortcuts.diary') || '일기 페이지' },
        { key: 'Ctrl + C', desc: t('shortcuts.calendar') || '캘린더 페이지' },
        { key: 'Ctrl + A', desc: t('shortcuts.analytics') || '통계 페이지' },
        { key: 'Ctrl + F', desc: t('shortcuts.search') || '검색창 포커스' },
      ],
    },
    {
      category: t('shortcuts.actions') || '작업',
      items: [
        { key: 'Ctrl + N', desc: t('shortcuts.new') || '새 일기 작성' },
        { key: 'Ctrl + S', desc: t('shortcuts.save') || '일기 저장' },
        { key: 'Ctrl + /', desc: t('shortcuts.help') || '단축키 도움말' },
        { key: 'Esc', desc: t('shortcuts.close') || '모달 닫기' },
      ],
    },
    {
      category: t('shortcuts.editor') || '에디터',
      items: [
        { key: 'Tab', desc: t('shortcuts.indent') || '들여쓰기' },
        { key: 'Shift + Tab', desc: t('shortcuts.outdent') || '내어쓰기' },
        { key: 'Ctrl + B', desc: t('shortcuts.bold') || '굵게' },
        { key: 'Ctrl + I', desc: t('shortcuts.italic') || '기울임' },
      ],
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-panel max-w-lg w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
                  <Command className="w-6 h-6 text-brand-500" />
                </div>
                <h2 className="text-xl font-bold text-surface-900 dark:text-white">
                  {t('shortcuts.title') || '키보드 단축키'}
                </h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-surface-100 dark:hover:bg-surface-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-surface-400" />
              </button>
            </div>

            <div className="space-y-6 max-h-[60vh] overflow-y-auto">
              {shortcuts.map((section, index) => (
                <div key={index}>
                  <h3 className="text-sm font-semibold text-surface-500 uppercase tracking-wider mb-3">
                    {section.category}
                  </h3>
                  <div className="space-y-2">
                    {section.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between py-2 border-b border-surface-100 dark:border-surface-700 last:border-0"
                      >
                        <span className="text-sm text-surface-700 dark:text-surface-300">
                          {item.desc}
                        </span>
                        <kbd className="flex items-center gap-1 px-2 py-1 bg-surface-100 dark:bg-surface-800 rounded text-xs font-mono text-surface-600 dark:text-surface-400">
                          {item.key.split(' + ').map((part, j, arr) => (
                            <span key={j} className="flex items-center gap-1">
                              {part === 'Ctrl' && <span className="text-xs">⌘</span>}
                              {part === 'Shift' && <span className="text-xs">⇧</span>}
                              {part === 'Esc' && <span className="text-xs">⎋</span>}
                              {part === 'Tab' && <span className="text-xs">⇥</span>}
                              {part === 'Enter' && <CornerDownLeft className="w-3 h-3" />}
                              {part === 'ArrowUp' && <ArrowUp className="w-3 h-3" />}
                              {part === 'ArrowDown' && <ArrowDown className="w-3 h-3" />}
                              {!['Ctrl', 'Shift', 'Esc', 'Tab', 'Enter', 'ArrowUp', 'ArrowDown'].includes(part) && part}
                              {j < arr.length - 1 && <span>+</span>}
                            </span>
                          ))}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-surface-200 dark:border-surface-700">
              <p className="text-xs text-surface-500 text-center">
                {t('shortcuts.hint') || '⚡ 단축키로 더 빠르게 일기를 작성해보세요!'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
