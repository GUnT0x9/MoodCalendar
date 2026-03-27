'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Filter, 
  Calendar, 
  Tag, 
  Smile,
  X,
  ChevronDown,
  SortAsc,
  SortDesc
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export interface TimelineFilters {
  moods: string[];
  tags: string[];
  dateRange: 'all' | '7d' | '30d' | '90d' | '1y' | 'custom';
  customStartDate?: string;
  customEndDate?: string;
  hasMedia: boolean | null;
  isFavorite: boolean | null;
  sortBy: 'newest' | 'oldest' | 'highest_mood' | 'lowest_mood' | 'longest';
}

interface TimelineFilterPanelProps {
  filters: TimelineFilters;
  onChange: (filters: TimelineFilters) => void;
  availableTags: string[];
  availableMoods: string[];
  isOpen: boolean;
  onClose: () => void;
}

const defaultFilters: TimelineFilters = {
  moods: [],
  tags: [],
  dateRange: 'all',
  hasMedia: null,
  isFavorite: null,
  sortBy: 'newest',
};

export function TimelineFilterPanel({ 
  filters, 
  onChange, 
  availableTags, 
  availableMoods,
  isOpen,
  onClose
}: TimelineFilterPanelProps) {
  const { t } = useLanguage();
  const [localFilters, setLocalFilters] = useState(filters);

  const handleApply = () => {
    onChange(localFilters);
    onClose();
  };

  const handleReset = () => {
    setLocalFilters(defaultFilters);
    onChange(defaultFilters);
  };

  const toggleArrayValue = (key: 'moods' | 'tags', value: string) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter(v => v !== value)
        : [...prev[key], value]
    }));
  };

  const moodEmojis: Record<string, string> = {
    happy: '😊',
    calm: '😌',
    excited: '🤩',
    neutral: '😐',
    sad: '😔',
    anxious: '😰',
    frustrated: '😤',
    tired: '😴',
  };

  const sortOptions = [
    { value: 'newest', label: t('timeline.sort.newest') || 'Newest first' },
    { value: 'oldest', label: t('timeline.sort.oldest') || 'Oldest first' },
    { value: 'highest_mood', label: t('timeline.sort.highest') || 'Highest mood' },
    { value: 'lowest_mood', label: t('timeline.sort.lowest') || 'Lowest mood' },
    { value: 'longest', label: t('timeline.sort.longest') || 'Longest entries' },
  ];

  const dateRangeOptions = [
    { value: 'all', label: t('timeline.filter.allTime') || 'All time' },
    { value: '7d', label: t('analytics.timeRange.7d') || 'Last 7 days' },
    { value: '30d', label: t('analytics.timeRange.30d') || 'Last 30 days' },
    { value: '90d', label: t('analytics.timeRange.90d') || 'Last 3 months' },
    { value: '1y', label: t('analytics.timeRange.1y') || 'Last year' },
    { value: 'custom', label: t('timeline.filter.custom') || 'Custom range' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-surface-900/30 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-surface-800 shadow-2xl z-50 overflow-y-auto"
          >
            <div className="sticky top-0 bg-white dark:bg-surface-800 border-b border-surface-200 dark:border-surface-700 p-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-brand-600" />
                <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
                  {t('timeline.filter.title') || 'Filter & Sort'}
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
              >
                <X className="w-5 h-5 text-surface-500" />
              </button>
            </div>

            <div className="p-4 space-y-6">
              {/* Sort Section */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  {localFilters.sortBy === 'oldest' ? (
                    <SortAsc className="w-4 h-4 text-surface-500" />
                  ) : (
                    <SortDesc className="w-4 h-4 text-surface-500" />
                  )}
                  <h3 className="font-medium text-surface-900 dark:text-white">
                    {t('timeline.sort.title') || 'Sort by'}
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {sortOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => setLocalFilters(prev => ({ ...prev, sortBy: option.value as any }))}
                      className={`px-3 py-2 rounded-lg text-sm transition-all ${
                        localFilters.sortBy === option.value
                          ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400 ring-2 ring-brand-500'
                          : 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400 hover:bg-surface-200'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </section>

              {/* Date Range Section */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-surface-500" />
                  <h3 className="font-medium text-surface-900 dark:text-white">
                    {t('timeline.filter.dateRange') || 'Date Range'}
                  </h3>
                </div>
                <div className="space-y-2">
                  {dateRangeOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => setLocalFilters(prev => ({ ...prev, dateRange: option.value as any }))}
                      className={`w-full px-3 py-2 rounded-lg text-sm text-left transition-all ${
                        localFilters.dateRange === option.value
                          ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400'
                          : 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400 hover:bg-surface-200'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {/* Custom Date Inputs */}
                {localFilters.dateRange === 'custom' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="mt-3 space-y-2"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs text-surface-500 mb-1 block">From</label>
                        <input
                          type="date"
                          value={localFilters.customStartDate || ''}
                          onChange={(e) => setLocalFilters(prev => ({ ...prev, customStartDate: e.target.value }))}
                          className="w-full px-3 py-2 rounded-lg bg-surface-100 dark:bg-surface-700 text-surface-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-surface-500 mb-1 block">To</label>
                        <input
                          type="date"
                          value={localFilters.customEndDate || ''}
                          onChange={(e) => setLocalFilters(prev => ({ ...prev, customEndDate: e.target.value }))}
                          className="w-full px-3 py-2 rounded-lg bg-surface-100 dark:bg-surface-700 text-surface-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </section>

              {/* Mood Filter Section */}
              {availableMoods.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Smile className="w-4 h-4 text-surface-500" />
                    <h3 className="font-medium text-surface-900 dark:text-white">
                      {t('mood.title') || 'Moods'}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableMoods.map(mood => (
                      <button
                        key={mood}
                        onClick={() => toggleArrayValue('moods', mood)}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm transition-all ${
                          localFilters.moods.includes(mood)
                            ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400 ring-2 ring-brand-500'
                            : 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400 hover:bg-surface-200'
                        }`}
                      >
                        <span>{moodEmojis[mood] || '💭'}</span>
                        <span className="capitalize">{t(`mood.${mood}`) || mood}</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Tags Filter Section */}
              {availableTags.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-surface-500" />
                    <h3 className="font-medium text-surface-900 dark:text-white">
                      {t('editor.tags') || 'Tags'}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableTags.slice(0, 20).map(tag => (
                      <button
                        key={tag}
                        onClick={() => toggleArrayValue('tags', tag)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                          localFilters.tags.includes(tag)
                            ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400 ring-2 ring-brand-500'
                            : 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400 hover:bg-surface-200'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Other Filters */}
              <section>
                <h3 className="font-medium text-surface-900 dark:text-white mb-3">
                  {t('timeline.filter.other') || 'Other Filters'}
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 rounded-lg bg-surface-50 dark:bg-surface-700/50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localFilters.hasMedia === true}
                      onChange={(e) => setLocalFilters(prev => ({ 
                        ...prev, 
                        hasMedia: e.target.checked ? true : null 
                      }))}
                      className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
                    />
                    <span className="text-sm text-surface-700 dark:text-surface-300">
                      {t('timeline.filter.hasMedia') || 'With photos or audio'}
                    </span>
                  </label>
                  
                  <label className="flex items-center gap-3 p-3 rounded-lg bg-surface-50 dark:bg-surface-700/50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localFilters.isFavorite === true}
                      onChange={(e) => setLocalFilters(prev => ({ 
                        ...prev, 
                        isFavorite: e.target.checked ? true : null 
                      }))}
                      className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
                    />
                    <span className="text-sm text-surface-700 dark:text-surface-300">
                      {t('timeline.filter.favorites') || 'Favorites only'}
                    </span>
                  </label>
                </div>
              </section>
            </div>

            {/* Action Buttons */}
            <div className="sticky bottom-0 bg-white dark:bg-surface-800 border-t border-surface-200 dark:border-surface-700 p-4 space-y-2">
              <button
                onClick={handleApply}
                className="w-full py-3 bg-brand-500 text-white rounded-xl font-medium hover:bg-brand-600 transition-colors"
              >
                {t('timeline.filter.apply') || 'Apply Filters'}
              </button>
              <button
                onClick={handleReset}
                className="w-full py-3 bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-300 rounded-xl font-medium hover:bg-surface-200 dark:hover:bg-surface-600 transition-colors"
              >
                {t('timeline.filter.reset') || 'Reset All'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
