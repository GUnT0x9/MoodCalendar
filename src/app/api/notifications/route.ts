import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import DiaryEntry from '@/models/DiaryEntry';
import jwt from 'jsonwebtoken';

interface Notification {
  id: string;
  type: 'streak' | 'insight' | 'milestone' | 'reminder';
  title: string;
  message: string;
  time: string;
  read: boolean;
  action?: string;
}

// Verify JWT token
function verifyToken(token: string): { userId: string; email: string } | null {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'moodcalendar-super-secret-key-2024-secure-random-string') as { userId: string; email: string };
    return decoded;
  } catch (error) {
    return null;
  }
}

// Get user ID from request
function getUserId(req: NextRequest): string | null {
  const token = req.cookies.get('token')?.value || req.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) return null;

  const decoded = verifyToken(token);
  return decoded?.userId || null;
}

// Calculate current streak
function calculateStreak(entries: any[]): number {
  if (entries.length === 0) return 0;
  
  const sortedDates = entries
    .map(e => e.entryDate)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  
  const uniqueDates = [...new Set(sortedDates)];
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < uniqueDates.length; i++) {
    const entryDate = new Date(uniqueDates[i]);
    entryDate.setHours(0, 0, 0, 0);
    
    const diffDays = Math.floor((today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === streak) {
      streak++;
    } else if (diffDays > streak) {
      break;
    }
  }
  
  return streak;
}

// Generate insights from entries
function generateInsights(entries: any[]): string | null {
  if (entries.length < 3) return null;
  
  // Check for day of week pattern
  const dayMoods: Record<string, number[]> = {};
  entries.forEach(entry => {
    const day = new Date(entry.entryDate).getDay();
    const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day];
    if (!dayMoods[dayName]) dayMoods[dayName] = [];
    dayMoods[dayName].push(entry.mood?.score || 5);
  });
  
  // Find day with highest average mood
  let bestDay = '';
  let bestAvg = 0;
  Object.entries(dayMoods).forEach(([day, scores]) => {
    if (scores.length >= 2) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      if (avg > bestAvg) {
        bestAvg = avg;
        bestDay = day;
      }
    }
  });
  
  if (bestDay && bestAvg >= 7) {
    return `Your ${bestDay}s are usually positive!`;
  }
  
  return null;
}

// GET /api/notifications - Get user notifications
export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Get user's entries
    const entries = await DiaryEntry.find({ userId }).sort({ entryDate: -1 });
    
    const notifications: Notification[] = [];
    
    // Streak notification
    const streak = calculateStreak(entries);
    if (streak >= 3) {
      notifications.push({
        id: `streak-${streak}`,
        type: 'streak',
        title: '연속 기록 달성!',
        message: `${streak}일 연속으로 일기를 작성 중입니다! 계속坚持하세요!`,
        time: 'just now',
        read: false,
      });
    }
    
    // Insight notification
    const insight = generateInsights(entries);
    if (insight) {
      notifications.push({
        id: `insight-${Date.now()}`,
        type: 'insight',
        title: '새로운 통찰',
        message: insight,
        time: '1d ago',
        read: false,
      });
    }
    
    // First entry milestone
    if (entries.length === 1) {
      notifications.push({
        id: 'milestone-first',
        type: 'milestone',
        title: '첫 일기 작성 완료!',
        message: '첫 번째 일기를 작성했습니다. 훌륭한 시작입니다!',
        time: 'just now',
        read: false,
      });
    }
    
    // 7 entries milestone
    if (entries.length === 7) {
      notifications.push({
        id: 'milestone-7',
        type: 'milestone',
        title: '7일 달성!',
        message: '일주일 동안 일기를 작성했습니다. 멋진 습관을 만들고 있어요!',
        time: 'just now',
        read: false,
      });
    }
    
    // 30 entries milestone
    if (entries.length === 30) {
      notifications.push({
        id: 'milestone-30',
        type: 'milestone',
        title: '30일 달성!',
        message: '30일 동안 일기를 작성했습니다. 감정 관리의 프로가 되어가고 있어요!',
        time: 'just now',
        read: false,
      });
    }
    
    return NextResponse.json({
      success: true,
      notifications,
      unreadCount: notifications.filter(n => !n.read).length,
    });
    
  } catch (error) {
    console.error('GET notifications error:', error);
    return NextResponse.json({ error: 'Failed to fetch notifications' }, { status: 500 });
  }
}

// POST /api/notifications/mark-read - Mark notifications as read
export async function POST(req: NextRequest) {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { notificationIds } = await req.json();
    
    // For now, just return success as notifications are generated dynamically
    // In a production app, you'd store read status in the database
    
    return NextResponse.json({
      success: true,
      message: 'Notifications marked as read',
    });
    
  } catch (error) {
    console.error('POST notifications error:', error);
    return NextResponse.json({ error: 'Failed to mark notifications as read' }, { status: 500 });
  }
}
