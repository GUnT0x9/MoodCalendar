'use client';

import { motion } from 'framer-motion';
import { EventCalendar } from '@/components/calendar/EventCalendar';
import { CalendarView } from '@/components/calendar/CalendarView';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function CalendarPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-2">
                {t('calendar.title') || 'Calendar & Events'}
              </h1>
              <p className="text-surface-500">
                {t('calendar.subtitle') || 'Manage your schedule and track how events affect your mood'}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <CalendarView />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <EventCalendar />
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
