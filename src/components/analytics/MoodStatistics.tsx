'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Smile, Frown, Meh, Zap, Clock } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';

interface MoodStats {
  totalEntries: number;
  moodDistribution: Record<string, { count: number; percentage: number; emoji: string; color: string }>;
  averageMoodScore: number;
  moodTrend: { date: string; score: number; mood: string }[];
  streak: { current: number; longest: number };
  mostProductiveTime: string;
  tags: Record<string, number>;
  wordCount: {
    total: number;
    average: number;
    max: number;
  };
}

interface MoodStatisticsProps {
  period?: '7d' | '30d' | '90d' | '1y';
}

export function MoodStatistics({ period = '30d' }: MoodStatisticsProps) {
  const { t } = useLanguage();
  const { token } = useAuth();
  const [stats, setStats] = useState<MoodStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
  }, [period, token]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/stats?period=${period}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch statistics');
      }

      setStats(data.stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="glass-panel p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-surface-200 dark:bg-surface-700 rounded w-1/3" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-surface-200 dark:bg-surface-700 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel p-6">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!stats || stats.totalEntries === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-surface-500">
          {t('stats.noData') || 'No data available for the selected period. Start writing diary entries to see your mood statistics!'}
        </p>
      </div>
    );
  }

  const getMoodIcon = (mood: string) => {
    switch (mood.toLowerCase()) {
      case 'happy':
      case 'excited':
        return <Smile className="w-5 h-5" />;
      case 'sad':
      case 'frustrated':
      case 'anxious':
        return <Frown className="w-5 h-5" />;
      default:
        return <Meh className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-xl font-semibold text-surface-900 dark:text-white">
            {t('stats.title') || 'Mood Statistics'}
          </h2>
          <p className="text-sm text-surface-500">
            {t('stats.subtitle') || `Last ${period.replace('d', ' days').replace('y', ' year')}`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          <span className="text-sm font-medium">{stats.streak?.current || 0} {t('stats.dayStreak') || 'day streak'}</span>
        </div>
      </motion.div>

      {/* Key Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <StatCard
          icon={TrendingUp}
          label={t('stats.averageMood') || 'Average Mood'}
          value={stats.averageMoodScore?.toFixed(1) || '0.0'}
          color="brand"
        />
        <StatCard
          icon={Calendar}
          label={t('stats.totalEntries') || 'Total Entries'}
          value={stats.totalEntries}
          color="green"
        />
        <StatCard
          icon={Zap}
          label={t('stats.longestStreak') || 'Longest Streak'}
          value={`${stats.streak?.longest || 0} ${t('stats.days') || 'days'}`}
          color="orange"
        />
        <StatCard
          icon={Clock}
          label={t('stats.mostProductiveTime') || 'Most Productive'}
          value={stats.mostProductiveTime || '-'}
          color="purple"
        />
      </motion.div>

      {/* Mood Distribution */}
      {stats.moodDistribution && Object.keys(stats.moodDistribution).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">
            {t('stats.moodDistribution') || 'Mood Distribution'}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Object.entries(stats.moodDistribution)
              .sort((a, b) => b[1].count - a[1].count)
              .map(([mood, data]) => (
                <motion.div
                  key={mood}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{data.emoji}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium capitalize text-surface-700 dark:text-surface-300">
                        {mood}
                      </p>
                      <p className="text-xs text-surface-500">{data.count} {t('stats.entries') || 'entries'}</p>
                    </div>
                  </div>
                  <div className="w-full bg-surface-200 dark:bg-surface-700 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.percentage}%` }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: data.color }}
                    />
                  </div>
                  <p className="text-xs text-surface-500 mt-1 text-right">{data.percentage}%</p>
                </motion.div>
              ))}
          </div>
        </motion.div>
      )}

      {/* Writing Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-panel p-6"
      >
        <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">
          {t('stats.writingStats') || 'Writing Statistics'}
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
            <p className="text-2xl font-bold text-brand-500">{stats.wordCount?.total?.toLocaleString() || 0}</p>
            <p className="text-xs text-surface-500">{t('stats.totalWords') || 'Total Words'}</p>
          </div>
          <div className="text-center p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
            <p className="text-2xl font-bold text-brand-500">{stats.wordCount?.average || 0}</p>
            <p className="text-xs text-surface-500">{t('stats.avgWordsPerEntry') || 'Avg Words/Entry'}</p>
          </div>
          <div className="text-center p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
            <p className="text-2xl font-bold text-brand-500">{stats.wordCount?.max || 0}</p>
            <p className="text-xs text-surface-500">{t('stats.longestEntry') || 'Longest Entry'}</p>
          </div>
        </div>
      </motion.div>

      {/* Top Tags */}
      {Object.keys(stats.tags).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">
            {t('stats.topTags') || 'Top Tags'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(stats.tags)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 10)
              .map(([tag, count]) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-surface-100 dark:bg-surface-700 rounded-full text-sm text-surface-700 dark:text-surface-300"
                >
                  #{tag} <span className="text-surface-500">({count})</span>
                </span>
              ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: 'brand' | 'green' | 'orange' | 'purple';
}) {
  const colorClasses = {
    brand: 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400',
    green: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    orange: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
    purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
  };

  return (
    <div className="glass-panel p-4">
      <div className={`p-2 rounded-lg w-fit mb-3 ${colorClasses[color]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-2xl font-bold text-surface-900 dark:text-white">{value}</p>
      <p className="text-sm text-surface-500">{label}</p>
    </div>
  );
}
