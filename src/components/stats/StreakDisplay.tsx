'use client';

import { motion } from 'framer-motion';
import { Flame, Award, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface StreakDisplayProps {
  currentStreak: number;
  longestStreak: number;
  weeklyProgress?: number;
  weeklyTotal?: number;
}

export function StreakDisplay({ currentStreak, longestStreak, weeklyProgress = 0, weeklyTotal = 7 }: StreakDisplayProps) {
  const { t } = useLanguage();
  const isRecord = currentStreak >= longestStreak && currentStreak > 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-4 mb-6"
    >
      {/* Current Streak */}
      <div className="flex-1 glass-panel p-4 flex items-center gap-4">
        <div className={`
          p-3 rounded-xl
          ${isRecord ? 'bg-gradient-to-br from-orange-400 to-red-500' : 'bg-orange-100 dark:bg-orange-900/30'}
        `}>
          <Flame className={`w-6 h-6 ${isRecord ? 'text-white' : 'text-orange-500'}`} />
        </div>
        
        <div>
          <p className="text-sm text-surface-500 dark:text-surface-400">{t('streak.current')}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-surface-900 dark:text-white">
              {currentStreak}
            </span>
            <span className="text-sm text-surface-500">{t('common.days')}</span>
          </div>
          {isRecord && (
            <span className="text-xs text-orange-500 font-medium">{t('streak.newRecord')} 🔥</span>
          )}
        </div>
      </div>

      {/* Longest Streak */}
      <div className="flex-1 glass-panel p-4 flex items-center gap-4">
        <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30">
          <Award className="w-6 h-6 text-purple-500" />
        </div>
        
        <div>
          <p className="text-sm text-surface-500 dark:text-surface-400">{t('streak.best')}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-surface-900 dark:text-white">
              {longestStreak}
            </span>
            <span className="text-sm text-surface-500">{t('common.days')}</span>
          </div>
        </div>
      </div>

      {/* Weekly Progress */}
      <div className="flex-1 glass-panel p-4 flex items-center gap-4">
        <div className="p-3 rounded-xl bg-brand-100 dark:bg-brand-900/30">
          <TrendingUp className="w-6 h-6 text-brand-500" />
        </div>
        
        <div>
          <p className="text-sm text-surface-500 dark:text-surface-400">{t('streak.thisWeek')}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-surface-900 dark:text-white">{weeklyProgress}/{weeklyTotal}</span>
            <span className="text-sm text-surface-500">{t('common.days')}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
