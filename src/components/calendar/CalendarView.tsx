'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
  isSameDay
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Mood } from '@/types';

interface CalendarDay {
  date: Date;
  mood?: Mood;
  hasEntry: boolean;
}

interface CalendarViewProps {
  compact?: boolean;
}

// Sample data - would come from API in real app
const SAMPLE_ENTRIES: { date: string; mood: Mood }[] = [
  { date: '2025-03-01', mood: { emoji: '😊', name: 'Happy', color: '#FCD34D', score: 8 } },
  { date: '2025-03-03', mood: { emoji: '😌', name: 'Calm', color: '#6EE7B7', score: 7 } },
  { date: '2025-03-05', mood: { emoji: '😐', name: 'Neutral', color: '#D1D5DB', score: 5 } },
  { date: '2025-03-08', mood: { emoji: '😊', name: 'Happy', color: '#FCD34D', score: 8 } },
  { date: '2025-03-10', mood: { emoji: '😰', name: 'Anxious', color: '#C4B5FD', score: 2 } },
  { date: '2025-03-12', mood: { emoji: '😌', name: 'Calm', color: '#6EE7B7', score: 7 } },
  { date: '2025-03-15', mood: { emoji: '🤩', name: 'Excited', color: '#F472B6', score: 9 } },
];

export function CalendarView({ compact = false }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const getDayData = (date: Date): CalendarDay => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const entry = SAMPLE_ENTRIES.find(e => e.date === dateStr);
    
    return {
      date,
      mood: entry?.mood,
      hasEntry: !!entry,
    };
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (compact) {
    return (
      <div className="glass-panel p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-surface-900 dark:text-white">
            {format(currentMonth, 'MMMM yyyy')}
          </h3>
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="p-1 rounded hover:bg-surface-100 dark:hover:bg-surface-700"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-1 rounded hover:bg-surface-100 dark:hover:bg-surface-700"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {weekDays.map(day => (
            <div key={day} className="text-xs text-surface-400 py-1">
              {day[0]}
            </div>
          ))}
          
          {days.map((day, index) => {
            const dayData = getDayData(day);
            const isCurrentMonth = isSameMonth(day, currentMonth);
            
            return (
              <motion.button
                key={day.toISOString()}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.01 }}
                className={`
                  aspect-square rounded-lg flex items-center justify-center text-sm
                  transition-all duration-200
                  ${!isCurrentMonth ? 'opacity-30' : ''}
                  ${isToday(day) ? 'ring-2 ring-brand-500' : ''}
                  ${dayData.hasEntry ? 'hover:scale-110' : 'hover:bg-surface-100 dark:hover:bg-surface-700'}
                `}
              >
                {dayData.mood ? (
                  <span className="text-lg">{dayData.mood.emoji}</span>
                ) : (
                  <span className="text-surface-400">{format(day, 'd')}</span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Mood Legend */}
        <div className="mt-4 pt-4 border-t border-surface-200 dark:border-surface-700">
          <div className="flex items-center justify-between text-xs text-surface-500">
            <span>Mood this month</span>
            <span className="font-medium">
              {SAMPLE_ENTRIES.filter(e => {
                const d = new Date(e.date);
                return d.getMonth() === currentMonth.getMonth();
              }).length} entries
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-surface-900 dark:text-white">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentMonth(new Date())}
            className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
          >
            Today
          </button>
          <button
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-surface-200 dark:bg-surface-700 rounded-xl overflow-hidden">
        {weekDays.map(day => (
          <div 
            key={day} 
            className="bg-surface-50 dark:bg-surface-800 py-2 text-center text-sm font-medium text-surface-500"
          >
            {day}
          </div>
        ))}
        
        {days.map((day, index) => {
          const dayData = getDayData(day);
          const isCurrentMonth = isSameMonth(day, currentMonth);
          
          return (
            <motion.div
              key={day.toISOString()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.005 }}
              className={`
                bg-white dark:bg-surface-800 min-h-[100px] p-2
                ${!isCurrentMonth ? 'opacity-40 bg-surface-50 dark:bg-surface-900/50' : ''}
                ${isToday(day) ? 'ring-2 ring-inset ring-brand-500' : ''}
              `}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`
                  text-sm font-medium
                  ${isToday(day) ? 'text-brand-600' : 'text-surface-700 dark:text-surface-300'}
                `}>
                  {format(day, 'd')}
                </span>
                {dayData.hasEntry && (
                  <span className="text-lg">{dayData.mood?.emoji}</span>
                )}
              </div>
              
              {dayData.hasEntry && (
                <div 
                  className="mt-2 h-1 rounded-full"
                  style={{ backgroundColor: dayData.mood?.color }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
