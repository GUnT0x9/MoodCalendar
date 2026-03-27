'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { DiaryEntry } from '@/types';

interface MoodHeatmapProps {
  entries: DiaryEntry[];
  year?: number;
}

export function MoodHeatmap({ entries, year = new Date().getFullYear() }: MoodHeatmapProps) {
  const { t } = useLanguage();

  const { months, weekDays, days, weeks, stats } = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    // Create a map of date -> entry mood score
    const entryMap = new Map<string, { mood: string; score: number }>();
    entries.forEach(entry => {
      const dateStr = new Date(entry.entryDate).toISOString().split('T')[0];
      const moodScores: Record<string, number> = {
        happy: 8,
        excited: 9,
        calm: 7,
        neutral: 5,
        tired: 4,
        sad: 3,
        anxious: 2,
        frustrated: 2,
      };
      entryMap.set(dateStr, { 
        mood: entry.mood.name.toLowerCase(), 
        score: entry.mood.score || moodScores[entry.mood.name.toLowerCase()] || 5 
      });
    });

    // Generate all days for the year
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);
    const days: { date: Date; dateStr: string; entry?: { mood: string; score: number } }[] = [];
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      days.push({
        date: new Date(d),
        dateStr,
        entry: entryMap.get(dateStr)
      });
    }

    // Calculate stats
    const totalEntries = entries.filter(e => new Date(e.entryDate).getFullYear() === year).length;
    const uniqueDays = new Set(entries.map(e => new Date(e.entryDate).toISOString().split('T')[0])).size;
    const longestStreak = calculateLongestStreak(days);
    const currentStreak = calculateCurrentStreak(days);

    // Group days by week for display
    const weeks: typeof days[] = [];
    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }

    return { months, weekDays, days, weeks, stats: { totalEntries, uniqueDays, longestStreak, currentStreak } };
  }, [entries, year]);

  const getColorClass = (entry?: { mood: string; score: number }) => {
    if (!entry) return 'bg-surface-100 dark:bg-surface-800';
    
    const opacity = entry.score >= 7 ? '600' : entry.score >= 5 ? '500' : '400';
    
    switch (entry.mood) {
      case 'happy':
      case 'excited':
        return `bg-yellow-${opacity}`;
      case 'calm':
        return `bg-emerald-${opacity}`;
      case 'neutral':
        return `bg-gray-${opacity}`;
      case 'sad':
        return `bg-blue-${opacity}`;
      case 'anxious':
        return `bg-purple-${opacity}`;
      case 'frustrated':
        return `bg-red-${opacity}`;
      case 'tired':
        return `bg-gray-${opacity}`;
      default:
        return `bg-brand-${opacity}`;
    }
  };

  const getColor = (entry?: { mood: string; score: number }) => {
    if (!entry) return 'var(--color-surface-200)';
    
    const colors: Record<string, string> = {
      happy: '#FCD34D',
      excited: '#F472B6',
      calm: '#6EE7B7',
      neutral: '#D1D5DB',
      sad: '#93C5FD',
      anxious: '#C4B5FD',
      frustrated: '#FCA5A5',
      tired: '#9CA3AF',
    };
    
    return colors[entry.mood] || '#6366F1';
  };

  const getOpacity = (score: number) => {
    if (score >= 8) return 1;
    if (score >= 6) return 0.7;
    if (score >= 4) return 0.5;
    return 0.3;
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
            {t('analytics.charts.moodHeatmap') || 'Mood Heatmap'}
          </h3>
          <p className="text-sm text-surface-500 mt-1">
            {year} • {stats.uniqueDays} {t('common.days') || 'days'} • {stats.totalEntries} {t('common.entries') || 'entries'}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="text-right">
            <p className="font-semibold text-surface-900 dark:text-white">{stats.currentStreak}</p>
            <p className="text-xs text-surface-500">{t('streak.current') || 'Current streak'}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-surface-900 dark:text-white">{stats.longestStreak}</p>
            <p className="text-xs text-surface-500">{t('streak.best') || 'Best streak'}</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-4 text-xs text-surface-500">
        <span>Less</span>
        <div className="flex gap-1">
          {[0.2, 0.4, 0.6, 0.8, 1].map((opacity, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: '#6366F1', opacity }}
            />
          ))}
        </div>
        <span>More</span>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {/* Weekday labels */}
          <div className="flex flex-col gap-1 mr-2">
            {['M', 'W', 'F'].map((day, i) => (
              <div key={i} className="h-3 w-4 text-[10px] text-surface-400 flex items-center justify-center">
                {day}
              </div>
            ))}
          </div>

          {/* Month columns */}
          {Array.from({ length: 53 }, (_, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {Array.from({ length: 7 }, (_, dayIndex) => {
                const dayNum = weekIndex * 7 + dayIndex;
                const day = days[dayNum];
                
                if (!day) return <div key={dayIndex} className="w-3 h-3" />;

                const isToday = day.dateStr === new Date().toISOString().split('T')[0];
                
                return (
                  <motion.div
                    key={dayIndex}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: dayNum * 0.001 }}
                    className={`w-3 h-3 rounded-sm cursor-pointer transition-all hover:ring-2 hover:ring-brand-400 ${
                      isToday ? 'ring-2 ring-brand-500' : ''
                    }`}
                    style={{
                      backgroundColor: day.entry ? getColor(day.entry) : 'var(--color-surface-200)',
                      opacity: day.entry ? getOpacity(day.entry.score) : 0.3,
                    }}
                    title={day.entry 
                      ? `${day.dateStr}: ${day.entry.mood} (${day.entry.score}/10)`
                      : `${day.dateStr}: No entry`
                    }
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Mood Legend */}
      <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-surface-200 dark:border-surface-700">
        {['happy', 'calm', 'neutral', 'sad', 'anxious', 'frustrated', 'tired'].map(mood => {
          const moodEmojis: Record<string, string> = {
            happy: '😊',
            calm: '😌',
            neutral: '😐',
            sad: '😔',
            anxious: '😰',
            frustrated: '😤',
            tired: '😴',
          };
          const moodColors: Record<string, string> = {
            happy: '#FCD34D',
            calm: '#6EE7B7',
            neutral: '#D1D5DB',
            sad: '#93C5FD',
            anxious: '#C4B5FD',
            frustrated: '#FCA5A5',
            tired: '#9CA3AF',
          };
          
          return (
            <div key={mood} className="flex items-center gap-1.5 text-xs text-surface-600 dark:text-surface-400">
              <div 
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: moodColors[mood] }}
              />
              <span>{moodEmojis[mood]}</span>
              <span className="capitalize">{t(`mood.${mood}`) || mood}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function calculateLongestStreak(days: { entry?: { mood: string; score: number } }[]): number {
  let maxStreak = 0;
  let currentStreak = 0;
  
  days.forEach(day => {
    if (day.entry) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  });
  
  return maxStreak;
}

function calculateCurrentStreak(days: { entry?: { mood: string; score: number } }[]): number {
  // Reverse to find streak from today backwards
  const reversed = [...days].reverse();
  let streak = 0;
  
  for (const day of reversed) {
    if (day.entry) {
      streak++;
    } else {
      // Only count if it's today or consecutive days
      const today = new Date().toISOString().split('T')[0];
      const dayDate = day.date.toISOString().split('T')[0];
      if (dayDate !== today) break;
    }
  }
  
  return streak;
}
