'use client';

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';

interface ShortcutConfig {
  key: string;
  ctrl?: boolean;
  alt?: boolean;
  shift?: boolean;
  action: () => void;
  description: string;
  requireAuth?: boolean;
}

export function useKeyboardShortcuts() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const shortcuts: ShortcutConfig[] = [
    {
      key: 'n',
      ctrl: true,
      action: () => router.push('/diary?action=new'),
      description: '새 일기 작성',
      requireAuth: true,
    },
    {
      key: 'f',
      ctrl: true,
      action: () => document.querySelector<HTMLInputElement>('input[type="text"]')?.focus(),
      description: '검색창 포커스',
    },
    {
      key: 'd',
      ctrl: true,
      action: () => router.push('/diary'),
      description: '일기 페이지로 이동',
      requireAuth: true,
    },
    {
      key: 'c',
      ctrl: true,
      action: () => router.push('/calendar'),
      description: '캘린더 페이지로 이동',
      requireAuth: true,
    },
    {
      key: 'a',
      ctrl: true,
      action: () => router.push('/analytics'),
      description: '통계 페이지로 이동',
      requireAuth: true,
    },
    {
      key: '/',
      action: () => {
        const event = new CustomEvent('toggle-shortcuts-help');
        window.dispatchEvent(event);
      },
      description: '단축키 도움말',
    },
    {
      key: 'Escape',
      action: () => {
        const event = new CustomEvent('close-modals');
        window.dispatchEvent(event);
      },
      description: '모든 모달 닫기',
    },
  ];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // 입력 필드에서 단축키 무시
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        if (e.key !== 'Escape') return;
      }

      const shortcut = shortcuts.find((s) => {
        const keyMatch = s.key.toLowerCase() === e.key.toLowerCase();
        const ctrlMatch = !!s.ctrl === (e.ctrlKey || e.metaKey);
        const altMatch = !!s.alt === e.altKey;
        const shiftMatch = !!s.shift === e.shiftKey;

        return keyMatch && ctrlMatch && altMatch && shiftMatch;
      });

      if (shortcut) {
        if (shortcut.requireAuth && !isAuthenticated) {
          return;
        }

        e.preventDefault();
        shortcut.action();
      }
    },
    [router, isAuthenticated, shortcuts]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return shortcuts;
}

export function KeyboardShortcutsHelp() {
  const shortcuts = useKeyboardShortcuts();

  return (
    <div className="space-y-2">
      {shortcuts.map((shortcut, index) => (
        <div
          key={index}
          className="flex items-center justify-between py-2 border-b border-surface-200 dark:border-surface-700 last:border-0"
        >
          <span className="text-sm text-surface-700 dark:text-surface-300">
            {shortcut.description}
          </span>
          <kbd className="px-2 py-1 bg-surface-100 dark:bg-surface-800 rounded text-xs font-mono text-surface-600 dark:text-surface-400">
            {shortcut.ctrl && 'Ctrl+'}
            {shortcut.alt && 'Alt+'}
            {shortcut.shift && 'Shift+'}
            {shortcut.key}
          </kbd>
        </div>
      ))}
    </div>
  );
}
