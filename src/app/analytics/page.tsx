'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  Activity,
  Heart,
  Trophy
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { MoodHeatmap } from '@/components/analytics/MoodHeatmap';
import { MoodStatistics } from '@/components/analytics/MoodStatistics';
import { InsightCards, generateSampleInsights } from '@/components/analytics/InsightCards';
import { Achievements, generateSampleBadges } from '@/components/achievements/Achievements';
import { DiaryEntry } from '@/types';
import { useLanguage } from '@/components/providers/LanguageProvider';

// Sample data with proper Mood interface
const sampleEntries: DiaryEntry[] = [
  { 
    id: '1', 
    userId: 'user1',
    entryDate: '2025-03-01', 
    entryTime: '09:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😊', name: 'Happy', color: '#FCD34D', score: 8 }, 
    title: 'Great day!',
    content: 'Great day!', 
    tags: ['work'], 
    wordCount: 10,
    isFavorite: false,
    isPinned: false,
    createdAt: '2025-03-01T09:00:00Z',
    updatedAt: '2025-03-01T09:00:00Z'
  },
  { 
    id: '2', 
    userId: 'user1',
    entryDate: '2025-03-02', 
    entryTime: '21:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😌', name: 'Calm', color: '#6EE7B7', score: 7 }, 
    title: 'Peaceful evening',
    content: 'Peaceful evening', 
    tags: ['relax'], 
    wordCount: 15,
    isFavorite: false,
    isPinned: false,
    createdAt: '2025-03-02T21:00:00Z',
    updatedAt: '2025-03-02T21:00:00Z'
  },
  { 
    id: '3', 
    userId: 'user1',
    entryDate: '2025-03-03', 
    entryTime: '10:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '🤩', name: 'Excited', color: '#F472B6', score: 9 }, 
    title: 'New project!',
    content: 'New project started!', 
    tags: ['work', 'achievement'], 
    wordCount: 25,
    isFavorite: true,
    isPinned: false,
    createdAt: '2025-03-03T10:00:00Z',
    updatedAt: '2025-03-03T10:00:00Z'
  },
  { 
    id: '4', 
    userId: 'user1',
    entryDate: '2025-03-04', 
    entryTime: '20:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😊', name: 'Happy', color: '#FCD34D', score: 8 }, 
    title: 'Productive',
    content: 'Productive day', 
    tags: ['work'], 
    wordCount: 20,
    isFavorite: false,
    isPinned: false,
    createdAt: '2025-03-04T20:00:00Z',
    updatedAt: '2025-03-04T20:00:00Z'
  },
  { 
    id: '5', 
    userId: 'user1',
    entryDate: '2025-03-05', 
    entryTime: '22:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😐', name: 'Neutral', color: '#D1D5DB', score: 5 }, 
    title: 'Regular day',
    content: 'Regular day', 
    tags: [], 
    wordCount: 12,
    isFavorite: false,
    isPinned: false,
    createdAt: '2025-03-05T22:00:00Z',
    updatedAt: '2025-03-05T22:00:00Z'
  },
  { 
    id: '6', 
    userId: 'user1',
    entryDate: '2025-03-06', 
    entryTime: '18:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😊', name: 'Happy', color: '#FCD34D', score: 8 }, 
    title: 'Weekend!',
    content: 'Weekend vibes', 
    tags: ['fun'], 
    wordCount: 18,
    isFavorite: false,
    isPinned: false,
    createdAt: '2025-03-06T18:00:00Z',
    updatedAt: '2025-03-06T18:00:00Z'
  },
  { 
    id: '7', 
    userId: 'user1',
    entryDate: '2025-03-07', 
    entryTime: '07:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😌', name: 'Calm', color: '#6EE7B7', score: 7 }, 
    title: 'Meditation',
    content: 'Meditation session', 
    tags: ['wellness'], 
    wordCount: 30,
    isFavorite: true,
    isPinned: false,
    createdAt: '2025-03-07T07:00:00Z',
    updatedAt: '2025-03-07T07:00:00Z'
  },
  { 
    id: '8', 
    userId: 'user1',
    entryDate: '2025-03-08', 
    entryTime: '23:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '🤩', name: 'Excited', color: '#F472B6', score: 9 }, 
    title: 'Milestone!',
    content: 'Completed milestone', 
    tags: ['work', 'achievement'], 
    wordCount: 45,
    isFavorite: true,
    isPinned: false,
    createdAt: '2025-03-08T23:00:00Z',
    updatedAt: '2025-03-08T23:00:00Z'
  },
  { 
    id: '9', 
    userId: 'user1',
    entryDate: '2025-03-09', 
    entryTime: '19:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😊', name: 'Happy', color: '#FCD34D', score: 8 }, 
    title: 'Family time',
    content: 'Family time', 
    tags: ['family'], 
    wordCount: 22,
    isFavorite: false,
    isPinned: false,
    createdAt: '2025-03-09T19:00:00Z',
    updatedAt: '2025-03-09T19:00:00Z'
  },
  { 
    id: '10', 
    userId: 'user1',
    entryDate: '2025-03-10', 
    entryTime: '23:30',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😴', name: 'Tired', color: '#93C5FD', score: 4 }, 
    title: 'Long day',
    content: 'Long day', 
    tags: ['work'], 
    wordCount: 15,
    isFavorite: false,
    isPinned: false,
    createdAt: '2025-03-10T23:30:00Z',
    updatedAt: '2025-03-10T23:30:00Z'
  },
  { 
    id: '11', 
    userId: 'user1',
    entryDate: '2025-03-11', 
    entryTime: '21:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😌', name: 'Calm', color: '#6EE7B7', score: 7 }, 
    title: 'Reading',
    content: 'Reading time', 
    tags: ['hobby'], 
    wordCount: 28,
    isFavorite: false,
    isPinned: false,
    createdAt: '2025-03-11T21:00:00Z',
    updatedAt: '2025-03-11T21:00:00Z'
  },
  { 
    id: '12', 
    userId: 'user1',
    entryDate: '2025-03-12', 
    entryTime: '22:00',
    timezone: 'Asia/Seoul',
    mood: { emoji: '😊', name: 'Happy', color: '#FCD34D', score: 8 }, 
    title: 'Progress!',
    content: 'Great progress!', 
    tags: ['work', 'achievement'], 
    wordCount: 35,
    isFavorite: true,
    isPinned: false,
    createdAt: '2025-03-12T22:00:00Z',
    updatedAt: '2025-03-12T22:00:00Z'
  },
];

const moodTrendData = [
  { date: 'Mon', mood: 6 },
  { date: 'Tue', mood: 7 },
  { date: 'Wed', mood: 5 },
  { date: 'Thu', mood: 8 },
  { date: 'Fri', mood: 7 },
  { date: 'Sat', mood: 9 },
  { date: 'Sun', mood: 8 },
];

const moodDistributionData = [
  { name: 'Happy', value: 35, color: '#FCD34D' },
  { name: 'Calm', value: 25, color: '#6EE7B7' },
  { name: 'Excited', value: 15, color: '#F472B6' },
  { name: 'Neutral', value: 10, color: '#D1D5DB' },
  { name: 'Sad', value: 8, color: '#93C5FD' },
  { name: 'Anxious', value: 7, color: '#C4B5FD' },
];

const dayOfWeekData = [
  { day: 'Mon', score: 6.2 },
  { day: 'Tue', score: 6.8 },
  { day: 'Wed', score: 5.5 },
  { day: 'Thu', score: 7.2 },
  { day: 'Fri', score: 6.9 },
  { day: 'Sat', score: 8.2 },
  { day: 'Sun', score: 7.8 },
];

export default function AnalyticsPage() {
  const { t } = useLanguage();
  const [timeRange, setTimeRange] = useState('30d');
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements'>('overview');
  const insights = generateSampleInsights();
  const badges = generateSampleBadges();

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-2">
                {t('analytics.title') || 'Your Analytics'}
              </h1>
              <p className="text-surface-500">
                {t('analytics.subtitle') || 'Discover patterns and insights about your emotional wellbeing'}
              </p>
            </motion.div>

            {/* Tab Navigation */}
            <div className="flex items-center gap-2 mb-8 border-b border-surface-200 dark:border-surface-700">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === 'overview'
                    ? 'border-brand-500 text-brand-600'
                    : 'border-transparent text-surface-500 hover:text-surface-700'
                }`}
              >
                {t('analytics.overview') || 'Overview'}
              </button>
              <button
                onClick={() => setActiveTab('achievements')}
                className={`px-4 py-3 font-medium transition-colors border-b-2 flex items-center gap-2 ${
                  activeTab === 'achievements'
                    ? 'border-brand-500 text-brand-600'
                    : 'border-transparent text-surface-500 hover:text-surface-700'
                }`}
              >
                <Trophy className="w-4 h-4" />
                {t('analytics.achievements') || 'Achievements'}
              </button>
            </div>

            {activeTab === 'overview' ? (
              <>
                {/* Time Range Selector */}
                <div className="flex items-center gap-2 mb-8">
                  {['7d', '30d', '90d', '1y'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        timeRange === range
                          ? 'bg-brand-500 text-white'
                          : 'bg-white dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700'
                      }`}
                    >
                      {t(`analytics.timeRange.${range}`)}
                    </button>
                  ))}
                </div>

                {/* Stats Overview */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                >
                  <StatCard
                    icon={Activity}
                    label={String(t('analytics.stats.averageMood') || 'Average Mood')}
                    value="7.2"
                    change="+0.5"
                    trend="up"
                    color="blue"
                  />
                  <StatCard
                    icon={Calendar}
                    label={String(t('analytics.stats.totalEntries') || 'Total Entries')}
                    value="47"
                    change="+12"
                    trend="up"
                    color="green"
                  />
                  <StatCard
                    icon={Clock}
                    label={String(t('analytics.stats.currentStreak') || 'Current Streak')}
                    value="12 days"
                    change={String(t('analytics.stats.best') || 'Best!')}
                    trend="up"
                    color="orange"
                  />
                  <StatCard
                    icon={Heart}
                    label={String(t('analytics.stats.positiveDays') || 'Positive Days')}
                    value="73%"
                    change="+5%"
                    trend="up"
                    color="pink"
                  />
                </motion.div>

                {/* Mood Statistics */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 }}
                  className="mb-8"
                >
                  <MoodStatistics period={timeRange as '7d' | '30d' | '90d' | '1y'} />
                </motion.div>

                {/* Mood Heatmap */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="mb-8"
                >
                  <MoodHeatmap entries={sampleEntries} year={2025} />
                </motion.div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  {/* Mood Trend */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-panel p-6"
                  >
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-6">
                      {String(t('analytics.charts.moodTrend') || 'Mood Trend')}
                    </h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={moodTrendData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="date" stroke="#64748b" />
                          <YAxis domain={[0, 10]} stroke="#64748b" />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'white', 
                              border: '1px solid #e2e8f0',
                              borderRadius: '8px'
                            }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="mood" 
                            stroke="#6366f1" 
                            strokeWidth={3}
                            dot={{ fill: '#6366f1', r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  {/* Mood Distribution */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-panel p-6"
                  >
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-6">
                      {String(t('analytics.charts.moodDistribution') || 'Mood Distribution')}
                    </h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={moodDistributionData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {moodDistributionData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap gap-3 justify-center mt-4">
                      {moodDistributionData.map((item) => (
                        <div key={item.name} className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-sm text-surface-600 dark:text-surface-400">
                            {item.name} ({item.value}%)
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Day of Week Pattern */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-panel p-6"
                  >
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-6">
                      {String(t('analytics.charts.dayOfWeek') || 'Mood by Day of Week')}
                    </h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dayOfWeekData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="day" stroke="#64748b" />
                          <YAxis domain={[0, 10]} stroke="#64748b" />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'white', 
                              border: '1px solid #e2e8f0',
                              borderRadius: '8px'
                            }}
                          />
                          <Bar dataKey="score" fill="#6366f1" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  {/* AI Insights */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <InsightCards insights={insights} />
                  </motion.div>
                </div>
              </>
            ) : (
              /* Achievements Tab */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Achievements badges={badges} />
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  change, 
  trend,
  color 
}: { 
  icon: any; 
  label: string; 
  value: string; 
  change: string;
  trend: 'up' | 'down' | 'neutral';
  color: string;
}) {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30',
    green: 'bg-green-100 text-green-600 dark:bg-green-900/30',
    orange: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30',
    pink: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30',
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {change && (
          <span className={`text-sm font-medium ${
            trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-surface-500'
          }`}>
            {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-surface-900 dark:text-white">{value}</p>
      <p className="text-sm text-surface-500">{label}</p>
    </div>
  );
}
