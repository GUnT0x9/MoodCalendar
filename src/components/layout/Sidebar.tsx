'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BookOpen, 
  Calendar, 
  BarChart3, 
  Settings, 
  LogOut,
  ListStart,
  CalendarDays,
  User
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';

export function Sidebar() {
  const { t } = useLanguage();
  const { user, logout, isAuthenticated } = useAuth();
  const pathname = usePathname();

  const navItems = [
    { id: 'diary', label: t('navigation.diary'), icon: BookOpen, href: '/' },
    { id: 'timeline', label: t('navigation.timeline'), icon: ListStart, href: '/timeline' },
    { id: 'calendar', label: t('navigation.calendar'), icon: CalendarDays, href: '/calendar' },
    { id: 'analytics', label: t('navigation.analytics'), icon: BarChart3, href: '/analytics' },
    { id: 'settings', label: t('navigation.settings'), icon: Settings, href: '/settings' },
  ];

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  // Get user initials
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <>
      {/* Fixed Sidebar */}
      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="fixed left-0 top-0 w-64 h-screen border-r border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 hidden lg:flex flex-col z-40"
      >
      {/* Logo */}
      <div className="p-6 border-b border-surface-200 dark:border-surface-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
            <span className="text-xl">🌙</span>
          </div>
          <div>
            <h1 className="font-bold text-lg text-surface-900 dark:text-white">{t('app.name')}</h1>
            <p className="text-xs text-surface-500">{t('app.tagline')}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400' 
                  : 'text-surface-600 dark:text-surface-400 hover:bg-surface-50 dark:hover:bg-surface-700/50'
                }
              `}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-brand-500' : ''}`} />
              <span className="font-medium">{item.label}</span>
              
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="mx-4 mb-4 p-4 rounded-2xl bg-surface-100 dark:bg-surface-700/50 space-y-2">
        {/* User Info */}
        {isAuthenticated && user && (
          <div className="px-4 py-3 mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-medium">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  getInitials(user.name)
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-surface-900 dark:text-white truncate">{user.name}</p>
                <p className="text-xs text-surface-500 truncate">{user.email}</p>
              </div>
            </div>
          </div>
        )}

        {/* Settings Shortcut */}
        <Link
          href="/settings"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-surface-600 dark:text-surface-400 hover:bg-white dark:hover:bg-surface-600 transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span>{t('navigation.settings') || 'Settings'}</span>
        </Link>

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-surface-600 dark:text-surface-400 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>{t('navigation.logout')}</span>
        </button>
      </div>
    </motion.aside>
    {/* Spacer for fixed sidebar */}
    <div className="hidden lg:block w-64 flex-shrink-0" />
    </>
  );
}
