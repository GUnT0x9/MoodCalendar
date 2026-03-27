'use client';

import { motion } from 'framer-motion';
import { 
  Trophy, 
  Flame, 
  Star, 
  Target, 
  Zap,
  Calendar,
  Pen,
  Heart,
  Lock
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  category: 'streak' | 'mood' | 'writing' | 'special';
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
}

interface AchievementsProps {
  badges: Badge[];
}

export function Achievements({ badges }: AchievementsProps) {
  const { t } = useLanguage();

  const unlockedBadges = badges.filter(b => b.progress >= b.maxProgress);
  const inProgressBadges = badges.filter(b => b.progress < b.maxProgress);

  const categories = [
    { id: 'streak', label: t('badges.categories.streak') || 'Streaks', icon: Flame },
    { id: 'mood', label: t('badges.categories.mood') || 'Mood Master', icon: Heart },
    { id: 'writing', label: t('badges.categories.writing') || 'Writing', icon: Pen },
    { id: 'special', label: t('badges.categories.special') || 'Special', icon: Star },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="glass-panel p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
              {t('badges.title') || 'Your Achievements'}
            </h3>
            <p className="text-sm text-surface-500 mt-1">
              {unlockedBadges.length} / {badges.length} {t('badges.unlocked') || 'unlocked'}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="text-2xl font-bold text-surface-900 dark:text-white">
              {unlockedBadges.length}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(unlockedBadges.length / badges.length) * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-brand-500 to-purple-500"
          />
        </div>
      </div>

      {/* Unlocked Badges */}
      {unlockedBadges.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-surface-500 uppercase tracking-wider mb-4">
            {t('badges.unlockedTitle') || 'Unlocked'}
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {unlockedBadges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="glass-panel p-4 text-center group hover:shadow-lg transition-all cursor-pointer"
              >
                <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-3 ${getTierStyles(badge.tier)}`}>
                  {badge.icon}
                </div>
                <h5 className="font-semibold text-surface-900 dark:text-white text-sm">
                  {badge.name}
                </h5>
                <p className="text-xs text-surface-500 mt-1 line-clamp-2">
                  {badge.description}
                </p>
                {badge.unlockedAt && (
                  <p className="text-[10px] text-surface-400 mt-2">
                    Unlocked {new Date(badge.unlockedAt).toLocaleDateString()}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* In Progress Badges */}
      {inProgressBadges.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-surface-500 uppercase tracking-wider mb-4">
            {t('badges.inProgress') || 'In Progress'}
          </h4>
          <div className="grid gap-3">
            {inProgressBadges.map((badge) => (
              <div
                key={badge.id}
                className="glass-panel p-4 flex items-center gap-4 opacity-75"
              >
                <div className="w-12 h-12 rounded-xl bg-surface-200 dark:bg-surface-700 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-surface-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="font-medium text-surface-900 dark:text-white">
                    {badge.name}
                  </h5>
                  <p className="text-sm text-surface-500 line-clamp-1">
                    {badge.description}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-surface-400 rounded-full"
                        style={{ width: `${(badge.progress / badge.maxProgress) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-surface-500">
                      {badge.progress}/{badge.maxProgress}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function getTierStyles(tier: Badge['tier']) {
  switch (tier) {
    case 'platinum':
      return 'bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600 dark:from-purple-900/30 dark:to-pink-900/30 dark:text-purple-400 ring-2 ring-purple-400';
    case 'gold':
      return 'bg-gradient-to-br from-yellow-100 to-amber-100 text-yellow-600 dark:from-yellow-900/30 dark:to-amber-900/30 dark:text-yellow-400 ring-2 ring-yellow-400';
    case 'silver':
      return 'bg-gradient-to-br from-gray-100 to-slate-100 text-slate-600 dark:from-slate-900/30 dark:to-gray-900/30 dark:text-slate-400 ring-2 ring-slate-400';
    case 'bronze':
      return 'bg-gradient-to-br from-orange-100 to-amber-100 text-orange-600 dark:from-orange-900/30 dark:to-amber-900/30 dark:text-orange-400 ring-2 ring-orange-400';
  }
}

// Sample badges generator
export function generateSampleBadges(): Badge[] {
  return [
    {
      id: 'first-entry',
      name: 'First Steps',
      description: 'Write your first diary entry',
      icon: <Pen className="w-6 h-6" />,
      category: 'writing',
      tier: 'bronze',
      unlockedAt: '2025-03-01',
      progress: 1,
      maxProgress: 1,
    },
    {
      id: 'week-streak',
      name: '7-Day Streak',
      description: 'Write for 7 consecutive days',
      icon: <Flame className="w-6 h-6" />,
      category: 'streak',
      tier: 'silver',
      unlockedAt: '2025-03-08',
      progress: 7,
      maxProgress: 7,
    },
    {
      id: 'month-streak',
      name: 'Month Master',
      description: 'Write for 30 consecutive days',
      icon: <Calendar className="w-6 h-6" />,
      category: 'streak',
      tier: 'gold',
      progress: 12,
      maxProgress: 30,
    },
    {
      id: 'mood-explorer',
      name: 'Mood Explorer',
      description: 'Track all 8 different moods',
      icon: <Heart className="w-6 h-6" />,
      category: 'mood',
      tier: 'silver',
      unlockedAt: '2025-03-15',
      progress: 8,
      maxProgress: 8,
    },
    {
      id: 'wordsmith',
      name: 'Wordsmith',
      description: 'Write 10,000 words total',
      icon: <Zap className="w-6 h-6" />,
      category: 'writing',
      tier: 'gold',
      progress: 5420,
      maxProgress: 10000,
    },
    {
      id: 'reflection-pro',
      name: 'Reflection Pro',
      description: 'Write 50 entries over 100 words',
      icon: <Target className="w-6 h-6" />,
      category: 'writing',
      tier: 'platinum',
      progress: 23,
      maxProgress: 50,
    },
    {
      id: 'early-bird',
      name: 'Early Bird',
      description: 'Write 10 entries before 8 AM',
      icon: <Star className="w-6 h-6" />,
      category: 'special',
      tier: 'bronze',
      unlockedAt: '2025-03-10',
      progress: 10,
      maxProgress: 10,
    },
    {
      id: 'night-owl',
      name: 'Night Owl',
      description: 'Write 20 entries after 10 PM',
      icon: <Star className="w-6 h-6" />,
      category: 'special',
      tier: 'silver',
      progress: 8,
      maxProgress: 20,
    },
    {
      id: 'quarter-streak',
      name: 'Quarter Champion',
      description: 'Write for 90 consecutive days',
      icon: <Trophy className="w-6 h-6" />,
      category: 'streak',
      tier: 'platinum',
      progress: 12,
      maxProgress: 90,
    },
    {
      id: 'positivity',
      name: 'Positivity',
      description: 'Have 10 consecutive happy days',
      icon: <Heart className="w-6 h-6" />,
      category: 'mood',
      tier: 'gold',
      progress: 4,
      maxProgress: 10,
    },
  ];
}
