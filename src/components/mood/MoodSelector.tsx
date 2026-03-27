'use client';

import { motion } from 'framer-motion';
import { Mood } from '@/types';
import { useLanguage } from '@/components/providers/LanguageProvider';

const DEFAULT_MOODS: Mood[] = [
  { emoji: '😊', name: 'Happy', color: '#FCD34D', score: 8 },
  { emoji: '😌', name: 'Calm', color: '#6EE7B7', score: 7 },
  { emoji: '🤩', name: 'Excited', color: '#F472B6', score: 9 },
  { emoji: '😐', name: 'Neutral', color: '#D1D5DB', score: 5 },
  { emoji: '😔', name: 'Sad', color: '#93C5FD', score: 3 },
  { emoji: '😰', name: 'Anxious', color: '#C4B5FD', score: 2 },
  { emoji: '😤', name: 'Frustrated', color: '#FCA5A5', score: 2 },
  { emoji: '😴', name: 'Tired', color: '#9CA3AF', score: 4 },
];

interface MoodSelectorProps {
  selected: Mood | null;
  onSelect: (mood: Mood) => void;
  size?: 'sm' | 'md' | 'lg';
}

export function MoodSelector({ selected, onSelect, size = 'md' }: MoodSelectorProps) {
  const { t } = useLanguage();
  const sizeClasses = {
    sm: 'text-xl p-2',
    md: 'text-3xl p-4',
    lg: 'text-4xl p-6',
  };

  return (
    <div className="grid grid-cols-4 gap-3">
      {DEFAULT_MOODS.map((mood, index) => (
        <motion.button
          key={mood.name}
          onClick={() => onSelect(mood)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className={`
            relative flex flex-col items-center justify-center
            rounded-2xl border-2 transition-all duration-200
            bg-white dark:bg-surface-800
            ${sizeClasses[size]}
            ${selected?.name === mood.name
              ? 'shadow-lg scale-105'
              : 'border-surface-200 hover:border-surface-300 hover:bg-surface-50 dark:border-surface-700 dark:hover:border-surface-600 dark:hover:bg-surface-700/50'
            }
          `}
          style={{
            borderColor: selected?.name === mood.name ? mood.color : undefined,
            backgroundColor: selected?.name === mood.name ? `${mood.color}20` : undefined,
          }}
        >
          <motion.span
            animate={selected?.name === mood.name ? { 
              scale: [1, 1.2, 1],
              rotate: [0, -10, 10, 0]
            } : {}}
            transition={{ duration: 0.5 }}
          >
            {mood.emoji}
          </motion.span>
          <span className="mt-2 text-xs font-medium text-surface-600 dark:text-surface-400">
            {t(`mood.${mood.name.toLowerCase()}`) || mood.name}
          </span>
          
          {selected?.name === mood.name && (
            <motion.div
              layoutId="selected-indicator"
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full"
              style={{ backgroundColor: mood.color }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
}
