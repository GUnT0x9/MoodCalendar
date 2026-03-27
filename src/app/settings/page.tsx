'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Database,
  Moon,
  Globe,
  ChevronRight,
  Download,
  Trash2,
  Clock,
  Calendar
} from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useLanguage, Language } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { DataExportModal } from '@/components/export/DataExportModal';
import { ProfileEditModal } from '@/components/profile/ProfileEditModal';
import { DiaryEntry } from '@/types';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const { user: authUser, updateUser, isAuthenticated, isLoading: authLoading } = useAuth();
  const [showExportModal, setShowExportModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [user, setUser] = useState({
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
  });
  const [notifications, setNotifications] = useState({
    dailyReminder: true,
    dailyReminderTime: '21:00',
    weeklyReport: true,
    streakAlert: true,
    aiInsights: false,
  });
  const [privacy, setPrivacy] = useState({
    encryption: true,
    biometric: false,
    cloudSync: true,
  });
  const [calendarPrefs, setCalendarPrefs] = useState({
    weekStartsOn: 0, // 0 = Sunday, 1 = Monday
    timeFormat: '24h', // '12h' | '24h'
  });

  // Update user data when authUser changes
  useEffect(() => {
    if (authUser) {
      setUser({
        name: authUser.name,
        email: authUser.email,
      });
    }
  }, [authUser]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated && typeof window !== 'undefined') {
      window.location.href = '/signup';
    }
  }, [authLoading, isAuthenticated]);

  const themes = t('settings.appearance.themes') as Record<string, string>;
  const languages = t('settings.appearance.languages') as Record<string, string>;

  // Sample entries for export
  const sampleEntries: DiaryEntry[] = [
    { id: '1', date: '2025-03-01', mood: 'happy', content: 'Great day!', tags: ['work'], wordCount: 10 },
    { id: '2', date: '2025-03-02', mood: 'calm', content: 'Peaceful evening', tags: ['relax'], wordCount: 15 },
  ];

  const handleSaveProfile = async (updatedUser: { name: string; email: string }) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/auth/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updatedUser),
      });

      const data = await response.json();

      if (data.success) {
        updateUser(data.user);
        setUser({
          name: data.user.name,
          email: data.user.email,
        });
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-surface-50 dark:bg-surface-900 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-2">
                {t('settings.title')}
              </h1>
              <p className="text-surface-500">
                {t('settings.description')}
              </p>
            </motion.div>

            <div className="space-y-6">
              {/* Profile Section */}
              <SettingsSection icon={User} title={t('settings.sections.profile')}>
                <div className="flex items-center gap-4 p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-2xl font-bold">
                    {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-surface-900 dark:text-white">{user.name}</h3>
                    <p className="text-sm text-surface-500">{user.email}</p>
                  </div>
                  <button 
                    onClick={() => setShowProfileModal(true)}
                    className="btn-secondary text-sm"
                  >
                    {t('settings.profile.edit')}
                  </button>
                </div>
              </SettingsSection>

              {/* Appearance Section */}
              <SettingsSection icon={Palette} title={t('settings.sections.appearance')}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Moon className="w-5 h-5 text-surface-500" />
                      <div>
                        <p className="font-medium text-surface-900 dark:text-white">{t('settings.appearance.theme')}</p>
                        <p className="text-sm text-surface-500">{t('settings.appearance.themeDesc')}</p>
                      </div>
                    </div>
                    <select 
                      value={theme}
                      onChange={(e) => setTheme(e.target.value as any)}
                      className="px-4 py-2 rounded-lg border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                    >
                      <option value="light">{themes?.light || 'Light'}</option>
                      <option value="dark">{themes?.dark || 'Dark'}</option>
                      <option value="system">{themes?.system || 'System'}</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-surface-500" />
                      <div>
                        <p className="font-medium text-surface-900 dark:text-white">{t('settings.appearance.language')}</p>
                        <p className="text-sm text-surface-500">{t('settings.appearance.languageDesc')}</p>
                      </div>
                    </div>
                    <select 
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as Language)}
                      className="px-4 py-2 rounded-lg border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                    >
                      <option value="en">{languages?.en || 'English'}</option>
                      <option value="ko">{languages?.ko || 'Korean'}</option>
                      <option value="ja">{languages?.ja || 'Japanese'}</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-surface-500" />
                      <div>
                        <p className="font-medium text-surface-900 dark:text-white">Time Format</p>
                        <p className="text-sm text-surface-500">12-hour or 24-hour clock</p>
                      </div>
                    </div>
                    <select 
                      value={calendarPrefs.timeFormat}
                      onChange={(e) => setCalendarPrefs(prev => ({ ...prev, timeFormat: e.target.value }))}
                      className="px-4 py-2 rounded-lg border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                    >
                      <option value="12h">12-hour (AM/PM)</option>
                      <option value="24h">24-hour</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-surface-500" />
                      <div>
                        <p className="font-medium text-surface-900 dark:text-white">Week Starts On</p>
                        <p className="text-sm text-surface-500">First day of the week</p>
                      </div>
                    </div>
                    <select 
                      value={calendarPrefs.weekStartsOn}
                      onChange={(e) => setCalendarPrefs(prev => ({ ...prev, weekStartsOn: parseInt(e.target.value) }))}
                      className="px-4 py-2 rounded-lg border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                    >
                      <option value={0}>Sunday</option>
                      <option value={1}>Monday</option>
                    </select>
                  </div>
                </div>
              </SettingsSection>

              {/* Notifications Section */}
              <SettingsSection icon={Bell} title={t('settings.sections.notifications')}>
                <div className="space-y-2">
                  <div className="space-y-2">
                    <ToggleSetting
                      label={t('settings.notifications.dailyReminder')}
                      description={t('settings.notifications.dailyReminderDesc')}
                      checked={notifications.dailyReminder}
                      onChange={() => setNotifications(prev => ({ ...prev, dailyReminder: !prev.dailyReminder }))}
                    />
                    {notifications.dailyReminder && (
                      <div className="ml-4 pl-4 border-l-2 border-brand-200 dark:border-brand-800">
                        <div className="flex items-center gap-3 p-3 bg-surface-50 dark:bg-surface-800/30 rounded-lg">
                          <Clock className="w-4 h-4 text-surface-400" />
                          <span className="text-sm text-surface-600 dark:text-surface-400">Reminder time:</span>
                          <input
                            type="time"
                            value={notifications.dailyReminderTime}
                            onChange={(e) => setNotifications(prev => ({ ...prev, dailyReminderTime: e.target.value }))}
                            className="px-3 py-1.5 rounded-lg border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white text-sm"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <ToggleSetting
                    label={t('settings.notifications.weeklyReport')}
                    description={t('settings.notifications.weeklyReportDesc')}
                    checked={notifications.weeklyReport}
                    onChange={() => setNotifications(prev => ({ ...prev, weeklyReport: !prev.weeklyReport }))}
                  />
                  <ToggleSetting
                    label={t('settings.notifications.streakAlert')}
                    description={t('settings.notifications.streakAlertDesc')}
                    checked={notifications.streakAlert}
                    onChange={() => setNotifications(prev => ({ ...prev, streakAlert: !prev.streakAlert }))}
                  />
                  <ToggleSetting
                    label={t('settings.notifications.aiInsights')}
                    description={t('settings.notifications.aiInsightsDesc')}
                    checked={notifications.aiInsights}
                    onChange={() => setNotifications(prev => ({ ...prev, aiInsights: !prev.aiInsights }))}
                  />
                </div>
              </SettingsSection>

              {/* Privacy Section */}
              <SettingsSection icon={Shield} title={t('settings.sections.privacy')}>
                <div className="space-y-2">
                  <ToggleSetting
                    label={t('settings.privacy.encryption')}
                    description={t('settings.privacy.encryptionDesc')}
                    checked={privacy.encryption}
                    onChange={() => setPrivacy(prev => ({ ...prev, encryption: !prev.encryption }))}
                  />
                  <ToggleSetting
                    label={t('settings.privacy.biometric')}
                    description={t('settings.privacy.biometricDesc')}
                    checked={privacy.biometric}
                    onChange={() => setPrivacy(prev => ({ ...prev, biometric: !prev.biometric }))}
                  />
                  <ToggleSetting
                    label={t('settings.privacy.cloudSync')}
                    description={t('settings.privacy.cloudSyncDesc')}
                    checked={privacy.cloudSync}
                    onChange={() => setPrivacy(prev => ({ ...prev, cloudSync: !prev.cloudSync }))}
                  />
                </div>
              </SettingsSection>

              {/* Data Section */}
              <SettingsSection icon={Database} title={t('settings.sections.data')}>
                <div className="space-y-3">
                  <button 
                    onClick={() => setShowExportModal(true)}
                    className="w-full flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Download className="w-5 h-5 text-surface-500" />
                      <div>
                        <p className="font-medium text-surface-900 dark:text-white">{t('settings.data.export')}</p>
                        <p className="text-sm text-surface-500">{t('settings.data.exportDesc')}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-surface-400" />
                  </button>

                  <button className="w-full flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <Trash2 className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="font-medium text-red-600 dark:text-red-400">{t('settings.data.delete')}</p>
                        <p className="text-sm text-red-500/70">{t('settings.data.deleteDesc')}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-red-400" />
                  </button>
                </div>
              </SettingsSection>

              {/* Version */}
              <div className="text-center text-sm text-surface-400 pt-4">
                {t('settings.version')}
              </div>
            </div>
          </div>
        </main>
      </div>

      <DataExportModal 
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        entries={sampleEntries}
      />

      <ProfileEditModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        user={user}
        onSave={handleSaveProfile}
      />
    </div>
  );
}

function SettingsSection({ icon: Icon, title, children }: { icon: any, title: string, children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel"
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
            <Icon className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          </div>
          <h2 className="text-lg font-semibold text-surface-900 dark:text-white">{title}</h2>
        </div>
        {children}
      </div>
    </motion.div>
  );
}

function ToggleSetting({ label, description, checked, onChange }: { label: string, description: string, checked: boolean, onChange: () => void }) {
  return (
    <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
      <div>
        <p className="font-medium text-surface-900 dark:text-white">{label}</p>
        <p className="text-sm text-surface-500">{description}</p>
      </div>
      <button
        onClick={onChange}
        className={`w-12 h-6 rounded-full transition-colors relative ${
          checked ? 'bg-brand-500' : 'bg-surface-300 dark:bg-surface-600'
        }`}
      >
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
          checked ? 'left-7' : 'left-1'
        }`} />
      </button>
    </div>
  );
}
