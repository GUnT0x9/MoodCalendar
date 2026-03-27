'use client';

import { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headphones, Plus, X, Sparkles } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Mood } from '@/types';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';
import { Onboarding } from '@/components/ui/Onboarding';
import { useKeyboardShortcuts } from '@/components/ui/KeyboardShortcuts';

// Lazy load heavy components
const MoodSelector = lazy(() => import('@/components/mood/MoodSelector').then(m => ({ default: m.MoodSelector })));
const EntryEditor = lazy(() => import('@/components/diary/EntryEditor').then(m => ({ default: m.EntryEditor })));
const CalendarView = lazy(() => import('@/components/calendar/CalendarView').then(m => ({ default: m.CalendarView })));
const StreakDisplay = lazy(() => import('@/components/stats/StreakDisplay').then(m => ({ default: m.StreakDisplay })));
const AIChat = lazy(() => import('@/components/ai/AIChat').then(m => ({ default: m.AIChat })));

// Component Skeletons for Suspense fallback
const SkeletonCard = ({ height = 'h-24' }: { height?: string }) => (
  <div className={`${height} bg-surface-200 dark:bg-surface-700 rounded-xl animate-pulse`} />
);

const SkeletonMoodSelector = () => (
  <div className="flex gap-3">
    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <div key={i} className="w-14 h-14 bg-surface-200 dark:bg-surface-700 rounded-full animate-pulse" />
    ))}
  </div>
);

export default function Home() {
  const { t } = useLanguage();
  const { isAuthenticated, isLoading, user, token } = useAuth();
  const [activeView, setActiveView] = useState<'diary' | 'calendar' | 'analytics'>('diary');
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [showQuickEntry, setShowQuickEntry] = useState(false);
  
  // Real stats from API
  const [stats, setStats] = useState({
    currentStreak: 0,
    longestStreak: 0,
    weeklyProgress: 0,
    weeklyTotal: 7,
    totalEntries: 0,
    totalWords: 0,
    lastEntryDate: null,
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Initialize keyboard shortcuts
  useKeyboardShortcuts();

  // Fetch real stats from API
  useEffect(() => {
    const fetchStats = async () => {
      if (!token) {
        setStatsLoading(false);
        return;
      }

      try {
        setStatsLoading(true);
        const response = await fetch('/api/stats', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch stats');
        }

        const data = await response.json();
        if (data.success && data.stats) {
          setStats(data.stats);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
        // Keep default 0 values on error
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStats();
  }, [token]);

  // Redirect to signup if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated && typeof window !== 'undefined') {
      window.location.href = '/signup';
    }
  }, [isLoading, isAuthenticated]);

  // Show loading while checking auth
  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-surface-50 dark:bg-surface-900 flex items-center justify-center">
        <div className="text-surface-500 dark:text-surface-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 flex items-center justify-between"
            >
              <div>
                <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-2">
                  {t('home.greeting') || 'Welcome back'}, {user?.name?.split(' ')[0] || 'Friend'}! 👋
                </h1>
                <p className="text-surface-500 dark:text-surface-400">
                  {t('home.subtitle') || "How are you feeling today? Let's capture your mood."}
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                {/* Customer Support Button */}
                <button
                  onClick={() => setIsAIChatOpen(true)}
                  className="flex items-center gap-2 px-4 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
                >
                  <Headphones className="w-5 h-5" />
                  <span>{t('Customer Service') || 'Customer Support'}</span>
                </button>
              </div>
            </motion.div>

            {/* Streak Display - Dynamic from real stats */}
            <Suspense fallback={<SkeletonCard height="h-32" />}>
              <StreakDisplay 
                currentStreak={stats.currentStreak} 
                longestStreak={stats.longestStreak}
                weeklyProgress={stats.weeklyProgress}
                weeklyTotal={stats.weeklyTotal}
              />
            </Suspense>

            {/* Mood Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">
                {t('home.selectMood')}
              </h2>
              <Suspense fallback={<SkeletonMoodSelector />}>
                <MoodSelector selected={selectedMood} onSelect={setSelectedMood} />
              </Suspense>
            </motion.div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Entry Editor */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2"
              >
                <Suspense fallback={<SkeletonCard height="h-96" />}>
                  <EntryEditor selectedMood={selectedMood} />
                </Suspense>
              </motion.div>

              {/* Right Sidebar - Calendar & Achievements */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Suspense fallback={<SkeletonCard height="h-64" />}>
                    <CalendarView compact />
                  </Suspense>
                </motion.div>

                {/* Mini Achievements Preview - Hidden until real data */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-panel p-4"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-surface-900 dark:text-white">Your Stats</h3>
                    <a href="/analytics" className="text-sm text-brand-500 hover:text-brand-600">View All</a>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-surface-50 dark:bg-surface-700/50 rounded-xl">
                      <p className="text-2xl font-bold text-brand-500">{stats.totalEntries}</p>
                      <p className="text-xs text-surface-500">Total Entries</p>
                    </div>
                    <div className="text-center p-3 bg-surface-50 dark:bg-surface-700/50 rounded-xl">
                      <p className="text-2xl font-bold text-brand-500">{stats.totalWords.toLocaleString()}</p>
                      <p className="text-xs text-surface-500">Words Written</p>
                    </div>
                  </div>
                </motion.div>

                {/* AI Insights Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="glass-panel p-4"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-brand-500" />
                    <h3 className="font-semibold text-surface-900 dark:text-white">Quick Stats</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-surface-50 dark:bg-surface-700/50 rounded-xl">
                      <p className="text-sm text-surface-700 dark:text-surface-300">
                        📝 {stats.totalEntries > 0 
                          ? `You've written ${stats.totalEntries} diary ${stats.totalEntries === 1 ? 'entry' : 'entries'}`
                          : 'Start writing your first diary entry today!'}
                      </p>
                    </div>
                    <div className="p-3 bg-surface-50 dark:bg-surface-700/50 rounded-xl">
                      <p className="text-sm text-surface-700 dark:text-surface-300">
                        � {stats.currentStreak > 0 
                          ? `Current streak: ${stats.currentStreak} ${stats.currentStreak === 1 ? 'day' : 'days'}`
                          : 'Build your writing streak by journaling daily'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Customer Support Chat Sidebar */}
      <Suspense fallback={null}>
        <AIChat 
          isOpen={isAIChatOpen} 
          onClose={() => setIsAIChatOpen(false)} 
        />
      </Suspense>

      {/* Quick Entry FAB */}
      <div className="fixed bottom-6 right-6 z-30 lg:hidden">
        <AnimatePresence>
          {showQuickEntry && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="absolute bottom-16 right-0 bg-white dark:bg-surface-800 rounded-xl shadow-lg border border-surface-200 dark:border-surface-700 p-4 w-64 mb-2"
            >
              <p className="text-sm font-medium text-surface-900 dark:text-white mb-3">Quick Mood Entry</p>
              <div className="flex gap-2">
                {['😊', '😌', '😐', '😔', '😰'].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => {
                      setSelectedMood({ emoji, name: emoji, score: 5, color: '#FCD34D' });
                      setShowQuickEntry(false);
                    }}
                    className="text-2xl hover:scale-125 transition-transform"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowQuickEntry(!showQuickEntry)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-brand-500 to-purple-500 text-white shadow-lg flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {showQuickEntry ? (
              <motion.div
                key="close"
                initial={{ rotate: -90 }}
                animate={{ rotate: 0 }}
                exit={{ rotate: 90 }}
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="plus"
                initial={{ rotate: 90 }}
                animate={{ rotate: 0 }}
                exit={{ rotate: -90 }}
              >
                <Plus className="w-6 h-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        <Onboarding onComplete={() => setShowOnboarding(false)} />
      </div>
    </div>
  );
}
