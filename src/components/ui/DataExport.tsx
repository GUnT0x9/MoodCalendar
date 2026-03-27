'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Upload, FileJson, FileSpreadsheet, Check, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useAuth } from '@/components/providers/AuthProvider';
import { toast } from 'sonner';

interface DataExportProps {
  onClose?: () => void;
}

export function DataExport({ onClose }: DataExportProps) {
  const { t } = useLanguage();
  const { token } = useAuth();
  const [activeTab, setActiveTab] = useState<'export' | 'import'>('export');
  const [format, setFormat] = useState<'json' | 'csv'>('json');
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await fetch(`/api/export?format=${format}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Export failed');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mood-calendar-export.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast.success(t('export.success') || '데이터보내기 완료!');
      onClose?.();
    } catch (error) {
      toast.error(t('export.error') || '데이터보내기 중 오류가 발생했습니다');
    } finally {
      setIsExporting(false);
    }
  };

  const handleImport = async () => {
    if (!importFile) return;

    setIsImporting(true);
    try {
      const formData = new FormData();
      formData.append('file', importFile);

      const response = await fetch('/api/import', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) throw new Error('Import failed');

      const data = await response.json();
      toast.success(`${data.count} ${t('import.success') || '개의 일기를 가져왔습니다!'}`);
      onClose?.();
    } catch (error) {
      toast.error(t('import.error') || '데이터 가져오기 중 오류가 발생했습니다');
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="glass-panel p-6 max-w-lg w-full">
      {/* Tabs */}
      <div className="flex gap-2 mb-6 p-1 bg-surface-100 dark:bg-surface-800 rounded-xl">
        <button
          onClick={() => setActiveTab('export')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'export'
              ? 'bg-white dark:bg-surface-700 text-brand-500 shadow-sm'
              : 'text-surface-500 hover:text-surface-700'
          }`}
        >
          <Download className="w-4 h-4" />
          {t('export.title') || '보내기'}
        </button>
        <button
          onClick={() => setActiveTab('import')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'import'
              ? 'bg-white dark:bg-surface-700 text-brand-500 shadow-sm'
              : 'text-surface-500 hover:text-surface-700'
          }`}
        >
          <Upload className="w-4 h-4" />
          {t('import.title') || '가져오기'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'export' ? (
          <motion.div
            key="export"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            <p className="text-sm text-surface-500 mb-4">
              {t('export.description') || '일기 데이터를보내어 백업하거나 다른 앱에서 사용할 수 있습니다.'}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setFormat('json')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  format === 'json'
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                    : 'border-surface-200 dark:border-surface-700 hover:border-surface-300'
                }`}
              >
                <FileJson className={`w-8 h-8 mx-auto mb-2 ${format === 'json' ? 'text-brand-500' : 'text-surface-400'}`} />
                <p className="font-medium text-sm">JSON</p>
                <p className="text-xs text-surface-500">{t('export.jsonDesc') || '모든 데이터 포함'}</p>
              </button>

              <button
                onClick={() => setFormat('csv')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  format === 'csv'
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                    : 'border-surface-200 dark:border-surface-700 hover:border-surface-300'
                }`}
              >
                <FileSpreadsheet className={`w-8 h-8 mx-auto mb-2 ${format === 'csv' ? 'text-brand-500' : 'text-surface-400'}`} />
                <p className="font-medium text-sm">CSV</p>
                <p className="text-xs text-surface-500">{t('export.csvDesc') || '엑셀 호환'}</p>
              </button>
            </div>

            <button
              onClick={handleExport}
              disabled={isExporting}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white rounded-xl font-medium transition-all"
            >
              {isExporting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <Download className="w-5 h-5" />
              )}
              {isExporting ? (t('export.exporting') || '보내는 중...') : (t('export.download') || '다운로드')}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="import"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <p className="text-sm text-surface-500 mb-4">
              {t('import.description') || '이전에 백업한 데이터를 가져옵니다. 기존 데이터와 병합됩니다.'}
            </p>

            <div className="border-2 border-dashed border-surface-300 dark:border-surface-700 rounded-xl p-6 text-center">
              <input
                type="file"
                accept=".json,.csv"
                onChange={(e) => setImportFile(e.target.files?.[0] || null)}
                className="hidden"
                id="import-file"
              />
              <label
                htmlFor="import-file"
                className="cursor-pointer flex flex-col items-center"
              >
                <Upload className="w-8 h-8 text-surface-400 mb-2" />
                <p className="text-sm font-medium text-surface-700 dark:text-surface-300">
                  {importFile ? importFile.name : (t('import.selectFile') || '파일 선택')}
                </p>
                <p className="text-xs text-surface-500 mt-1">
                  {t('import.supportedFormats') || 'JSON, CSV 파일 지원'}
                </p>
              </label>
            </div>

            {importFile && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg"
              >
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-sm text-green-700 dark:text-green-400">
                  {t('import.fileSelected') || '파일이 선택되었습니다'}
                </span>
              </motion.div>
            )}

            <button
              onClick={handleImport}
              disabled={!importFile || isImporting}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white rounded-xl font-medium transition-all"
            >
              {isImporting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <Upload className="w-5 h-5" />
              )}
              {isImporting ? (t('import.importing') || '가져오는 중...') : (t('import.start') || '가져오기')}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
