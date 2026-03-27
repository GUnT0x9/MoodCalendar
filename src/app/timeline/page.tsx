'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { TimelineView } from '@/components/timeline/TimelineView';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { 
  TimelineFilterPanel, 
  TimelineFilters 
} from '@/components/timeline/TimelineFilterPanel';
import { SearchModal } from '@/components/search/SearchModal';
import { DiaryEntry } from '@/types';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';

const defaultFilters: TimelineFilters = {
  moods: [],
  tags: [],
  dateRange: 'all',
  hasMedia: null,
  isFavorite: null,
  sortBy: 'newest',
};

export default function TimelinePage() {
  const { t } = useLanguage();
  const { token } = useAuth();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TimelineFilters>(defaultFilters);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);

  // Fetch entries from API
  useEffect(() => {
    const fetchEntries = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setFetchError(null);

        const response = await fetch('/api/diary', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch entries');
        }

        const data = await response.json();
        setEntries(data.entries || []);
      } catch (error) {
        console.error('Error fetching entries:', error);
        setFetchError(error instanceof Error ? error.message : 'Failed to load entries');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEntries();
  }, [token]);

  // Extract unique tags and moods
  const { availableTags, availableMoods } = useMemo(() => {
    const tags = new Set<string>();
    const moods = new Set<string>();
    entries.forEach(entry => {
      entry.tags?.forEach(tag => tags.add(tag));
      if (entry.mood?.name) {
        moods.add(entry.mood.name.toLowerCase());
      }
    });
    return {
      availableTags: Array.from(tags),
      availableMoods: Array.from(moods)
    };
  }, [entries]);

  // Filter and sort entries
  const filteredEntries = useMemo(() => {
    let result = [...entries];

    // Date range filter
    if (filters.dateRange !== 'all') {
      const now = new Date();
      const days = filters.dateRange === '7d' ? 7 : filters.dateRange === '30d' ? 30 : filters.dateRange === '90d' ? 90 : 365;
      const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
      result = result.filter(e => new Date(e.entryDate || e.createdAt) >= cutoff);
    }

    // Custom date range
    if (filters.dateRange === 'custom' && filters.customStartDate && filters.customEndDate) {
      result = result.filter(e => {
        const date = new Date(e.entryDate || e.createdAt);
        return date >= new Date(filters.customStartDate!) && date <= new Date(filters.customEndDate!);
      });
    }

    // Mood filter
    if (filters.moods.length > 0) {
      result = result.filter(e => filters.moods.includes(e.mood?.name?.toLowerCase() || ''));
    }

    // Tags filter
    if (filters.tags.length > 0) {
      result = result.filter(e => filters.tags.some(tag => e.tags?.includes(tag)));
    }

    // Favorites filter
    if (filters.isFavorite) {
      result = result.filter(e => e.isFavorite);
    }

    // Sort
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'newest':
          return new Date(b.entryDate || b.createdAt).getTime() - new Date(a.entryDate || a.createdAt).getTime();
        case 'oldest':
          return new Date(a.entryDate || a.createdAt).getTime() - new Date(b.entryDate || b.createdAt).getTime();
        case 'highest_mood': {
          const moodScores: Record<string, number> = {
            excited: 9, happy: 8, calm: 7, neutral: 5, tired: 4, sad: 3, anxious: 2, frustrated: 2
          };
          return (moodScores[b.mood?.name?.toLowerCase() || ''] || 5) - (moodScores[a.mood?.name?.toLowerCase() || ''] || 5);
        }
        case 'lowest_mood': {
          const moodScores: Record<string, number> = {
            excited: 9, happy: 8, calm: 7, neutral: 5, tired: 4, sad: 3, anxious: 2, frustrated: 2
          };
          return (moodScores[a.mood?.name?.toLowerCase() || ''] || 5) - (moodScores[b.mood?.name?.toLowerCase() || ''] || 5);
        }
        case 'longest':
          return (b.wordCount || 0) - (a.wordCount || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [filters, entries]);

  // Count active filters
  const activeFilterCount = [
    filters.moods.length > 0,
    filters.tags.length > 0,
    filters.dateRange !== 'all',
    filters.isFavorite !== null,
    filters.hasMedia !== null
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-4xl mx-auto">
            {/* Header with Filter & Search buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-2">
                    {t('timeline.title') || 'Your Timeline'}
                  </h1>
                  <p className="text-surface-500">
                    {t('timeline.subtitle') || 'Browse through all your emotional journey entries'}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowSearchModal(true)}
                    className="p-2.5 rounded-xl bg-white dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors shadow-sm border border-surface-200 dark:border-surface-700"
                    title={t('timeline.search') || 'Search entries'}
                  >
                    <Search className="w-5 h-5" />
                  </button>
                  
                  <button
                    onClick={() => setShowFilterPanel(true)}
                    className={`p-2.5 rounded-xl transition-colors shadow-sm border flex items-center gap-2 ${
                      activeFilterCount > 0
                        ? 'bg-brand-500 text-white border-brand-500'
                        : 'bg-white dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700 border-surface-200 dark:border-surface-700'
                    }`}
                    title={t('timeline.filterTitle') || 'Filter entries'}
                  >
                    <Filter className="w-5 h-5" />
                    {activeFilterCount > 0 && (
                      <span className="text-sm font-medium">{activeFilterCount}</span>
                    )}
                  </button>
                </div>
              </div>

              {/* Active filter tags */}
              {activeFilterCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap gap-2 mt-4"
                >
                  {filters.moods.map(mood => (
                    <span 
                      key={mood}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-full text-sm"
                    >
                      {mood}
                      <button 
                        onClick={() => setFilters(prev => ({ ...prev, moods: prev.moods.filter(m => m !== mood) }))}
                        className="hover:text-brand-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {filters.tags.map(tag => (
                    <span 
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-sm"
                    >
                      #{tag}
                      <button 
                        onClick={() => setFilters(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }))}
                        className="hover:text-purple-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {filters.dateRange !== 'all' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-sm">
                      {filters.dateRange === '7d' ? t('analytics.timeRange.7d') : 
                       filters.dateRange === '30d' ? t('analytics.timeRange.30d') : 
                       filters.dateRange === '90d' ? t('analytics.timeRange.90d') : 
                       filters.dateRange === '1y' ? t('analytics.timeRange.1y') : t('timeline.filter.custom')}
                      <button 
                        onClick={() => setFilters(prev => ({ ...prev, dateRange: 'all' }))}
                        className="hover:text-emerald-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  <button
                    onClick={() => setFilters(defaultFilters)}
                    className="text-sm text-surface-500 hover:text-surface-700 dark:hover:text-surface-300 underline"
                  >
                    {t('timeline.filter.reset') || 'Clear all'}
                  </button>
                </motion.div>
              )}

              {/* Results count */}
              <p className="text-sm text-surface-500 mt-4">
                {t('timeline.showing') || 'Showing'} {filteredEntries.length} {t('common.of') || 'of'} {entries.length} {t('common.entries')}
                {isLoading && ' (Loading...)'}
              </p>
            </motion.div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500" />
              </div>
            ) : fetchError ? (
              <div className="text-center py-12 text-red-500">
                {fetchError}
              </div>
            ) : filteredEntries.length === 0 ? (
              <div className="text-center py-12 text-surface-500">
                {entries.length === 0 ? 'No diary entries yet. Start writing!' : 'No entries match your filters.'}
              </div>
            ) : (
              <TimelineView entries={filteredEntries} />
            )}
          </div>
        </main>
      </div>

      {/* Filter Panel */}
      <TimelineFilterPanel
        filters={filters}
        onChange={setFilters}
        availableTags={availableTags}
        availableMoods={availableMoods}
        isOpen={showFilterPanel}
        onClose={() => setShowFilterPanel(false)}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        entries={entries}
        onEntryClick={(entry) => {
          console.log('Clicked entry:', entry);
          setShowSearchModal(false);
        }}
      />
    </div>
  );
}
