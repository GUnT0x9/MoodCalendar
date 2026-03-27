'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, addDays, startOfWeek, isSameDay, parseISO } from 'date-fns';
import { Plus, Clock, Calendar as CalendarIcon, Trash2, Edit2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';

interface CalendarEvent {
  _id: string;
  title: string;
  description?: string;
  startDateTime: string;
  endDateTime: string;
  isAllDay: boolean;
  category: 'work' | 'personal' | 'health' | 'social' | 'other';
  color?: string;
}

const EVENT_CATEGORIES = {
  work: { color: '#6366f1', label: 'Work' },
  personal: { color: '#10b981', label: 'Personal' },
  health: { color: '#f59e0b', label: 'Health' },
  social: { color: '#ec4899', label: 'Social' },
  other: { color: '#6b7280', label: 'Other' },
};

const HOURS = Array.from({ length: 24 }, (_, i) => i);

export function EventCalendar() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [weekDays, setWeekDays] = useState(() => {
    const start = startOfWeek(new Date());
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  });

  const getEventsForHour = (hour: number) => {
    return events.filter(event => {
      const eventHour = parseInt(event.startTime.split(':')[0]);
      return eventHour === hour;
    });
  };

  return (
    <div className="glass-panel">
      {/* Header */}
      <div className="p-4 border-b border-surface-200 dark:border-surface-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-surface-900 dark:text-white flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-brand-500" />
            Daily Schedule
          </h2>
          <button
            onClick={() => setShowAddEvent(true)}
            className="p-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Week View Mini */}
        <div className="flex justify-between">
          {weekDays.map((day, index) => {
            const isSelected = isSameDay(day, selectedDate);
            const isToday = isSameDay(day, new Date());
            
            return (
              <button
                key={index}
                onClick={() => setSelectedDate(day)}
                className={`flex flex-col items-center p-2 rounded-xl transition-colors ${
                  isSelected 
                    ? 'bg-brand-500 text-white' 
                    : 'hover:bg-surface-100 dark:hover:bg-surface-800'
                }`}
              >
                <span className={`text-xs ${isSelected ? 'text-white' : 'text-surface-500'}`}>
                  {format(day, 'EEE')}
                </span>
                <span className={`text-lg font-semibold ${
                  isToday && !isSelected ? 'text-brand-500' : ''
                }`}>
                  {format(day, 'd')}
                </span>
                {isToday && (
                  <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-brand-500'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Grid */}
      <div className="h-[500px] overflow-y-auto">
        <div className="relative">
          {HOURS.map((hour) => {
            const hourEvents = getEventsForHour(hour);
            const timeLabel = format(new Date().setHours(hour, 0), 'h a');
            
            return (
              <div
                key={hour}
                className="flex min-h-[60px] border-b border-surface-100 dark:border-surface-800"
              >
                <div className="w-16 flex-shrink-0 flex items-start justify-center pt-2 text-xs text-surface-400 border-r border-surface-100 dark:border-surface-800">
                  {timeLabel}
                </div>
                <div className="flex-1 relative p-1">
                  {hourEvents.map((event) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mb-1 p-2 rounded-lg text-sm cursor-pointer hover:opacity-90 transition-opacity"
                      style={{ 
                        backgroundColor: `${EVENT_CATEGORIES[event.category].color}20`,
                        borderLeft: `3px solid ${EVENT_CATEGORIES[event.category].color}`,
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-surface-900 dark:text-white">
                          {event.title}
                        </span>
                        <span className="text-xs text-surface-500">
                          {event.duration}min
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3 text-surface-400" />
                        <span className="text-xs text-surface-500">{event.startTime}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Legend */}
      <div className="p-4 border-t border-surface-200 dark:border-surface-700">
        <div className="flex flex-wrap gap-3">
          {Object.entries(EVENT_CATEGORIES).map(([key, { color, label }]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-xs text-surface-500">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddEvent && (
        <AddEventModal onClose={() => setShowAddEvent(false)} />
      )}
    </div>
  );
}

function AddEventModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="bg-white dark:bg-surface-800 rounded-2xl p-6 w-full max-w-md m-4"
      >
        <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">
          Add New Event
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Event title..."
              className="w-full px-4 py-2 rounded-lg border border-surface-200 dark:border-surface-700 bg-transparent"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                Start Time
              </label>
              <input
                type="time"
                className="w-full px-4 py-2 rounded-lg border border-surface-200 dark:border-surface-700 bg-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                Duration (min)
              </label>
              <input
                type="number"
                placeholder="30"
                className="w-full px-4 py-2 rounded-lg border border-surface-200 dark:border-surface-700 bg-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {Object.entries(EVENT_CATEGORIES).map(([key, { color, label }]) => (
                <button
                  key={key}
                  className="px-3 py-1.5 rounded-full text-sm border border-surface-200 dark:border-surface-700 hover:border-brand-500 transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 btn-secondary">
            Cancel
          </button>
          <button onClick={onClose} className="flex-1 btn-primary">
            Add Event
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
