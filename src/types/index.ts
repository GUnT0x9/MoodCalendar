export interface Mood {
  emoji: string;
  name: string;
  color: string;
  score: number;
  intensity?: number;
}

export interface DiaryEntry {
  id: string;
  userId: string;
  entryDate: string;
  entryTime: string;
  timezone: string;
  mood: Mood;
  title?: string;
  content: string;
  wordCount: number;
  tags: string[];
  images?: string[];
  isFavorite: boolean;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarEvent {
  id: string;
  userId: string;
  title: string;
  description?: string;
  startDateTime: string;
  endDateTime: string;
  isAllDay: boolean;
  timezone: string;
  category: 'work' | 'personal' | 'health' | 'social' | 'other';
  color: string;
  linkedEntryId?: string;
}

export interface UserStats {
  currentStreak: number;
  longestStreak: number;
  totalEntries: number;
  totalWords: number;
  lastEntryDate?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  timezone: string;
  moodTrackingStyle: 'emoji' | 'slider' | 'color';
  customMoods?: Mood[];
  stats: UserStats;
}

export type ViewType = 'diary' | 'calendar' | 'timeline' | 'analytics' | 'settings';
