'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  X, 
  Calendar,
  Tag,
  Smile,
  Filter,
  ChevronDown
} from 'lucide-react';
import { DiaryEntry } from '@/types';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: DiaryEntry[];
  onEntryClick: (entry: DiaryEntry) => void;
}

export function SearchModal({ isOpen, onClose, entries, onEntryClick }: SearchModalProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Extract unique tags from entries
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    entries.forEach(entry => entry.tags?.forEach(tag => tags.add(tag)));
    return Array.from(tags).slice(0, 20);
  }, [entries]);

  // Extract unique moods
  const allMoods = useMemo(() => {
    const moods = new Set<string>();
    entries.forEach(entry => moods.add(entry.mood));
    return Array.from(moods);
  }, [entries]);

  // Filter entries
  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      const matchesQuery = query === '' || 
        entry.title?.toLowerCase().includes(query.toLowerCase()) ||
        entry.content.toLowerCase().includes(query.toLowerCase()) ||
        entry.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase()));

      const matchesMood = selectedMoods.length === 0 || selectedMoods.includes(entry.mood);
      const matchesTags = selectedTags.length === 0 || 
        selectedTags.some(tag => entry.tags?.includes(tag));

      return matchesQuery && matchesMood && matchesTags;
    });
  }, [entries, query, selectedMoods, selectedTags]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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

  const moodColors: Record<string, string> = {
    happy: '#FCD34D',
    calm: '#6EE7B7',
    excited: '#F472B6',
    neutral: '#D1D5DB',
    sad: '#93C5FD',
    anxious: '#C4B5FD',
    frustrated: '#FCA5A5',
    tired: '#9CA3AF',
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-surface-900/50 backdrop-blur-sm" />
        
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl mx-4"
          onClick={e => e.stopPropagation()}
        >
          <div className="bg-white dark:bg-surface-800 rounded-2xl shadow-2xl overflow-hidden border border-surface-200 dark:border-surface-700">
            {/* Search Input */}
            <div className="flex items-center gap-3 p-4 border-b border-surface-200 dark:border-surface-700">
              <Search className="w-5 h-5 text-surface-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('common.searchPlaceholder') || 'Search entries, tags, or content...'}
                className="flex-1 bg-transparent outline-none text-surface-900 dark:text-white placeholder:text-surface-400"
                autoFocus
              />
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-lg transition-colors ${
                  showFilters ? 'bg-brand-100 text-brand-600 dark:bg-brand-900/30' : 'text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700'
                }`}
              >
                <Filter className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-b border-surface-200 dark:border-surface-700 overflow-hidden"
                >
                  <div className="p-4 space-y-4">
                    {/* Mood Filter */}
                    <div>
                      <p className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                        {t('mood.title') || 'Filter by mood'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {allMoods.map(mood => (
                          <button
                            key={mood}
                            onClick={() => {
                              setSelectedMoods(prev => 
                                prev.includes(mood) 
                                  ? prev.filter(m => m !== mood)
                                  : [...prev, mood]
                              );
                            }}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-all ${
                              selectedMoods.includes(mood)
                                ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400 ring-2 ring-brand-500'
                                : 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400 hover:bg-surface-200'
                            }`}
                          >
                            <span>{moodEmojis[mood] || '💭'}</span>
                            <span className="capitalize">{mood}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tag Filter */}
                    {allTags.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                          {t('editor.tags') || 'Filter by tags'}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {allTags.map(tag => (
                            <button
                              key={tag}
                              onClick={() => {
                                setSelectedTags(prev => 
                                  prev.includes(tag) 
                                    ? prev.filter(t => t !== tag)
                                    : [...prev, tag]
                                );
                              }}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-all ${
                                selectedTags.includes(tag)
                                  ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400 ring-2 ring-brand-500'
                                  : 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400 hover:bg-surface-200'
                              }`}
                            >
                              <Tag className="w-3 h-3" />
                              <span>{tag}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results */}
            <div className="max-h-[50vh] overflow-y-auto">
              {filteredEntries.length === 0 ? (
                <div className="p-8 text-center text-surface-400">
                  <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>{query ? 'No entries found' : (t('common.noEntries') || 'Start typing to search...')}</p>
                </div>
              ) : (
                <div className="divide-y divide-surface-200 dark:divide-surface-700">
                  {filteredEntries.map(entry => (
                    <button
                      key={entry.id}
                      onClick={() => {
                        onEntryClick(entry);
                        onClose();
                      }}
                      className="w-full p-4 text-left hover:bg-surface-50 dark:hover:bg-surface-700/50 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <span 
                          className="text-2xl"
                          style={{ color: moodColors[entry.mood] }}
                        >
                          {moodEmojis[entry.mood] || '💭'}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-surface-900 dark:text-white truncate">
                            {entry.title || (t('common.untitled') || 'Untitled Entry')}
                          </h4>
                          <p className="text-sm text-surface-500 line-clamp-2 mt-1">
                            {entry.content}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-surface-400">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(entry.date).toLocaleDateString()}
                            </span>
                            {entry.tags && entry.tags.length > 0 && (
                              <span className="flex items-center gap-1">
                                <Tag className="w-3 h-3" />
                                {entry.tags.length} {t('common.tags') || 'tags'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 bg-surface-50 dark:bg-surface-900/50 border-t border-surface-200 dark:border-surface-700 text-xs text-surface-500 flex items-center justify-between">
              <span>
                {filteredEntries.length} {filteredEntries.length === 1 ? (t('common.result') || 'result') : (t('common.results') || 'results')}
              </span>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline">ESC to close</span>
                <span className="flex items-center gap-1">
                  <span className="px-1.5 py-0.5 bg-surface-200 dark:bg-surface-700 rounded text-[10px]">↑↓</span>
                  <span>to navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="px-1.5 py-0.5 bg-surface-200 dark:bg-surface-700 rounded text-[10px]">↵</span>
                  <span>to select</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
