'use client';

import { motion } from 'framer-motion';
import { format, isToday, isYesterday, parseISO } from 'date-fns';
import { Heart, Pin, CalendarDays } from 'lucide-react';
import { DiaryEntry } from '@/types';

interface TimelineViewProps {
  entries?: DiaryEntry[];
}

const moodConfig: Record<string, { emoji: string; color: string; score: number }> = {
  happy: { emoji: '😊', color: '#FCD34D', score: 8 },
  calm: { emoji: '😌', color: '#6EE7B7', score: 7 },
  excited: { emoji: '🤩', color: '#F472B6', score: 9 },
  neutral: { emoji: '😐', color: '#D1D5DB', score: 5 },
  sad: { emoji: '😔', color: '#93C5FD', score: 3 },
  anxious: { emoji: '😰', color: '#C4B5FD', score: 3 },
  frustrated: { emoji: '😤', color: '#FCA5A5', score: 2 },
  tired: { emoji: '😴', color: '#9CA3AF', score: 4 },
  great: { emoji: '😄', color: '#FCD34D', score: 9 },
  good: { emoji: '🙂', color: '#A7F3D0', score: 7 },
  okay: { emoji: '😐', color: '#D1D5DB', score: 5 },
  bad: { emoji: '😕', color: '#93C5FD', score: 3 },
  awful: { emoji: '😢', color: '#C4B5FD', score: 2 },
};

function getDateLabel(dateStr: string): string {
  if (!dateStr) return 'Unknown date';
  const date = parseISO(dateStr);
  if (isToday(date)) return 'Today';
  if (isYesterday(date)) return 'Yesterday';
  return format(date, 'EEEE, MMMM d');
}

export function TimelineView({ entries = [] }: TimelineViewProps) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-12">
        <CalendarDays className="w-12 h-12 mx-auto mb-4 text-surface-300" />
        <p className="text-surface-500">No entries found</p>
        <p className="text-sm text-surface-400 mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {entries.map((entry, index) => {
        const moodName = entry.mood?.name?.toLowerCase() || 'neutral';
        const mood = moodConfig[moodName] || { emoji: entry.mood?.emoji || '💭', color: entry.mood?.color || '#9CA3AF', score: entry.mood?.score || 5 };
        const entryDate = entry.entryDate || entry.createdAt;
        
        return (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-8 group"
          >
            {/* Timeline line */}
            {index !== entries.length - 1 && (
              <div className="absolute left-3 top-10 bottom-0 w-px bg-surface-200 dark:bg-surface-700" />
            )}
            
            {/* Mood dot on timeline */}
            <div 
              className="absolute left-0 top-3 w-6 h-6 rounded-full flex items-center justify-center text-sm ring-4 ring-white dark:ring-surface-900"
              style={{ backgroundColor: mood.color }}
            >
              {mood.emoji}
            </div>
            
            {/* Entry card */}
            <div className="glass-panel p-5 hover:shadow-lg transition-shadow cursor-pointer">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                    {getDateLabel(entryDate)}
                  </p>
                  {entry.title && (
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-white mt-1">
                      {entry.title}
                    </h3>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  {entry.isPinned && (
                    <Pin className="w-4 h-4 text-brand-500 fill-brand-500" />
                  )}
                  {entry.isFavorite && (
                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                  )}
                </div>
              </div>
              
              {/* Content preview */}
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed line-clamp-3">
                {entry.content}
              </p>
              
              {/* Images */}
              {entry.images && entry.images.length > 0 && (
                <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                  {entry.images.map((image, imgIndex) => (
                    <div 
                      key={imgIndex}
                      className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <img 
                        src={image} 
                        alt={`Entry image ${imgIndex + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
              
              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-100 dark:border-surface-700">
                <div className="flex items-center gap-2 flex-wrap">
                  {entry.tags?.map(tag => (
                    <span 
                      key={tag}
                      className="text-xs px-2 py-1 bg-surface-100 dark:bg-surface-700 rounded-full text-surface-600 dark:text-surface-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <span className="text-xs text-surface-400">
                  {entry.wordCount || 0} words
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
