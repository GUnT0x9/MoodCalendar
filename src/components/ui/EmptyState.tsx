'use client';

import { motion } from 'framer-motion';
import { FileText, Search, Calendar, Smile, Plus } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface EmptyStateProps {
  type: 'entries' | 'search' | 'calendar' | 'mood' | 'analytics';
  action?: () => void;
  actionHref?: string;
}

export function EmptyState({ type, action, actionHref }: EmptyStateProps) {
  const { t } = useLanguage();

  const configs = {
    entries: {
      icon: FileText,
      title: t('empty.entries.title') || '아직 작성한 일기가 없습니다',
      description: t('empty.entries.description') || '오늘의 감정을 기록해보세요. 첫 번째 일기를 작성하는 것은 큰 용기가 필요합니다.',
      actionText: t('empty.entries.action') || '첫 일기 작성하기',
    },
    search: {
      icon: Search,
      title: t('empty.search.title') || '검색 결과가 없습니다',
      description: t('empty.search.description') || '다른 키워드로 검색해보세요.',
      actionText: t('empty.search.action') || '검색어 초기화',
    },
    calendar: {
      icon: Calendar,
      title: t('empty.calendar.title') || '이 달에는 일기가 없습니다',
      description: t('empty.calendar.description') || '다른 월을 선택하거나 새로운 일기를 작성해보세요.',
      actionText: t('empty.calendar.action') || '일기 작성하기',
    },
    mood: {
      icon: Smile,
      title: t('empty.mood.title') || '아직 감정 데이터가 부족합니다',
      description: t('empty.mood.description') || '더 많은 일기를 작성하면 감정 통계를 확인할 수 있습니다.',
      actionText: t('empty.mood.action') || '일기 작성하기',
    },
    analytics: {
      icon: FileText,
      title: t('empty.analytics.title') || '분석할 데이터가 없습니다',
      description: t('empty.analytics.description') || '일기를 작성하면 통계와 인사이트를 확인할 수 있습니다.',
      actionText: t('empty.analytics.action') || '시작하기',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  const ActionButton = () => (
    <button
      onClick={action}
      className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
    >
      <Plus className="w-5 h-5" />
      {config.actionText}
    </button>
  );

  const ActionLink = () => (
    <Link
      href={actionHref || '/diary'}
      className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
    >
      <Plus className="w-5 h-5" />
      {config.actionText}
    </Link>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <div className="w-24 h-24 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mb-6">
        <Icon className="w-12 h-12 text-surface-400" />
      </div>
      <h3 className="text-xl font-semibold text-surface-900 dark:text-white mb-3">
        {config.title}
      </h3>
      <p className="text-surface-500 max-w-md mb-8">
        {config.description}
      </p>
      {action ? <ActionButton /> : <ActionLink />}
    </motion.div>
  );
}
