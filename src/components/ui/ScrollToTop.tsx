'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Flame } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollY / docHeight) * 100;

      setScrollProgress(progress);
      setIsVisible(scrollY > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-white dark:bg-surface-800 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all group"
        >
          {/* Progress Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              className="text-surface-200 dark:text-surface-700"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 20}`}
              strokeDashoffset={`${2 * Math.PI * 20 * (1 - scrollProgress / 100)}`}
              className="text-brand-500 transition-all duration-150"
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="w-5 h-5 text-surface-600 dark:text-surface-400 group-hover:text-brand-500 transition-colors" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

interface StreakProgressProps {
  current: number;
  goal: number;
}

export function StreakProgress({ current, goal }: StreakProgressProps) {
  const { t } = useLanguage();
  const progress = Math.min((current / goal) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel p-4 flex items-center gap-4"
    >
      <div className="relative w-16 h-16">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            className="text-surface-200 dark:text-surface-700"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 20}`}
            strokeDashoffset={`${2 * Math.PI * 20 * (1 - progress / 100)}`}
            className="text-orange-500 transition-all duration-500"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Flame className="w-6 h-6 text-orange-500" />
        </div>
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl font-bold text-surface-900 dark:text-white">
            {current}
          </span>
          <span className="text-sm text-surface-500">/ {goal} {t('streak.days') || '일'}</span>
        </div>
        <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="bg-orange-500 h-full rounded-full"
          />
        </div>
        <p className="text-xs text-surface-500 mt-1">
          {progress >= 100
            ? t('streak.goalReached') || '목표 달성! 🎉'
            : `${goal - current}${t('streak.daysLeft') || '일 더 작성하면 목표 달성!'}`
          }
        </p>
      </div>
    </motion.div>
  );
}
