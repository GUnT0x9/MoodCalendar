'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  FileJson, 
  FileText, 
  FileSpreadsheet,
  X,
  Check,
  Loader2,
  Calendar
} from 'lucide-react';
import { DiaryEntry } from '@/types';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface DataExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: DiaryEntry[];
}

type ExportFormat = 'json' | 'markdown' | 'csv';

export function DataExportModal({ isOpen, onClose, entries }: DataExportModalProps) {
  const { t } = useLanguage();
  const [format, setFormat] = useState<ExportFormat>('json');
  const [dateRange, setDateRange] = useState<'all' | '30d' | '90d' | '1y'>('all');
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let filteredEntries = [...entries];
    
    // Filter by date range
    if (dateRange !== 'all') {
      const now = new Date();
      const days = dateRange === '30d' ? 30 : dateRange === '90d' ? 90 : 365;
      const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
      filteredEntries = filteredEntries.filter(e => new Date(e.date) >= cutoff);
    }

    let content: string;
    let filename: string;
    let mimeType: string;

    switch (format) {
      case 'json':
        content = JSON.stringify({
          exportDate: new Date().toISOString(),
          totalEntries: filteredEntries.length,
          entries: filteredEntries.map(e => ({
            ...e,
            contentPlain: undefined, // Remove redundant field
          })),
        }, null, 2);
        filename = `moodcalendar-export-${new Date().toISOString().split('T')[0]}.json`;
        mimeType = 'application/json';
        break;

      case 'markdown':
        content = filteredEntries.map(e => {
          const date = new Date(e.date).toLocaleDateString();
          const moodEmoji = getMoodEmoji(e.mood);
          return `# ${e.title || 'Untitled Entry'} - ${date}\n\n**Mood:** ${moodEmoji} ${e.mood}\n\n${e.content}\n\n${e.tags?.length ? `**Tags:** ${e.tags.join(', ')}` : ''}\n\n---\n`;
        }).join('\n');
        filename = `moodcalendar-entries-${new Date().toISOString().split('T')[0]}.md`;
        mimeType = 'text/markdown';
        break;

      case 'csv':
        const headers = ['Date', 'Mood', 'Title', 'Content', 'Tags', 'Word Count', 'Favorite'];
        const rows = filteredEntries.map(e => [
          new Date(e.date).toISOString(),
          e.mood,
          e.title || '',
          `"${e.content.replace(/"/g, '""')}"`,
          e.tags?.join(';') || '',
          e.wordCount || 0,
          e.isFavorite ? 'Yes' : 'No',
        ]);
        content = [headers, ...rows].map(row => row.join(',')).join('\n');
        filename = `moodcalendar-data-${new Date().toISOString().split('T')[0]}.csv`;
        mimeType = 'text/csv';
        break;
    }

    // Download file
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setIsExporting(false);
    setExportSuccess(true);
    
    setTimeout(() => {
      setExportSuccess(false);
      onClose();
    }, 2000);
  };

  const getMoodEmoji = (mood: string) => {
    const emojis: Record<string, string> = {
      happy: '😊',
      calm: '😌',
      excited: '🤩',
      neutral: '😐',
      sad: '😔',
      anxious: '😰',
      frustrated: '😤',
      tired: '😴',
    };
    return emojis[mood] || '💭';
  };

  const formats = [
    {
      id: 'json' as const,
      name: 'JSON',
      description: t('export.formats.json') || 'Complete data with all metadata',
      icon: FileJson,
    },
    {
      id: 'markdown' as const,
      name: 'Markdown',
      description: t('export.formats.markdown') || 'Readable text format',
      icon: FileText,
    },
    {
      id: 'csv' as const,
      name: 'CSV',
      description: t('export.formats.csv') || 'Spreadsheet compatible',
      icon: FileSpreadsheet,
    },
  ];

  const dateRanges = [
    { value: 'all', label: t('export.range.all') || 'All entries' },
    { value: '1y', label: t('analytics.timeRange.1y') || 'Last year' },
    { value: '90d', label: t('analytics.timeRange.90d') || 'Last 3 months' },
    { value: '30d', label: t('analytics.timeRange.30d') || 'Last 30 days' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-surface-900/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div 
              className="bg-white dark:bg-surface-800 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-surface-200 dark:border-surface-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
                    <Download className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
                      {t('settings.data.export') || 'Export Data'}
                    </h2>
                    <p className="text-sm text-surface-500">
                      {entries.length} {t('common.entries') || 'entries'} available
                    </p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
                >
                  <X className="w-5 h-5 text-surface-500" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Success State */}
                {exportSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                      {t('export.success') || 'Export Complete!'}
                    </h3>
                    <p className="text-surface-500">
                      {t('export.downloaded') || 'Your data has been downloaded'}
                    </p>
                  </motion.div>
                ) : (
                  <>
                    {/* Format Selection */}
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-3">
                        {t('export.selectFormat') || 'Select Format'}
                      </label>
                      <div className="space-y-2">
                        {formats.map((fmt) => {
                          const Icon = fmt.icon;
                          return (
                            <button
                              key={fmt.id}
                              onClick={() => setFormat(fmt.id)}
                              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                                format === fmt.id
                                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                                  : 'border-surface-200 dark:border-surface-700 hover:border-surface-300'
                              }`}
                            >
                              <Icon className={`w-6 h-6 ${format === fmt.id ? 'text-brand-600' : 'text-surface-400'}`} />
                              <div className="text-left">
                                <p className={`font-medium ${format === fmt.id ? 'text-brand-700 dark:text-brand-400' : 'text-surface-900 dark:text-white'}`}>
                                  {fmt.name}
                                </p>
                                <p className="text-sm text-surface-500">{fmt.description}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Date Range Selection */}
                    <div>
                      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-3">
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {t('export.dateRange') || 'Date Range'}
                        </span>
                      </label>
                      <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value as any)}
                        className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 text-surface-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                      >
                        {dateRanges.map(range => (
                          <option key={range.value} value={range.value}>{range.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Privacy Notice */}
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
                      <p className="text-sm text-amber-800 dark:text-amber-300">
                        <strong>Privacy Note:</strong> Exported files contain your personal diary entries. 
                        Keep them secure and be careful when sharing.
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Footer */}
              {!exportSuccess && (
                <div className="px-6 py-4 border-t border-surface-200 dark:border-surface-700 flex gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 rounded-xl bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-300 font-medium hover:bg-surface-200 dark:hover:bg-surface-600 transition-colors"
                  >
                    {t('common.cancel') || 'Cancel'}
                  </button>
                  <button
                    onClick={handleExport}
                    disabled={isExporting}
                    className="flex-1 py-3 rounded-xl bg-brand-500 text-white font-medium hover:bg-brand-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isExporting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {t('export.exporting') || 'Exporting...'}
                      </>
                    ) : (
                      <>
                        <Download className="w-5 h-5" />
                        {t('export.download') || 'Download'}
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
