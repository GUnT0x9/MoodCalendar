import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import DiaryEntry from '@/models/DiaryEntry';
import jwt from 'jsonwebtoken';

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

// Calculate streaks from entries
function calculateStreaks(entries: any[]) {
  if (!entries || entries.length === 0) {
    return { currentStreak: 0, longestStreak: 0, weeklyProgress: 0 };
  }

  // Sort entries by date descending
  const sortedEntries = [...entries].sort((a, b) => 
    new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime()
  );

  // Calculate current streak
  let currentStreak = 0;
  let longestStreak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const entryDates = sortedEntries.map(e => {
    const date = new Date(e.entryDate);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
  });

  // Check if there's an entry today or yesterday to continue streak
  const hasTodayEntry = entryDates.includes(today.getTime());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const hasYesterdayEntry = entryDates.includes(yesterday.getTime());

  if (hasTodayEntry || hasYesterdayEntry) {
    currentStreak = hasTodayEntry ? 1 : 0;
    
    // Count consecutive days backwards from today or yesterday
    let checkDate = hasTodayEntry ? new Date(today) : new Date(yesterday);
    
    while (true) {
      checkDate.setDate(checkDate.getDate() - 1);
      if (entryDates.includes(checkDate.getTime())) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  const uniqueDates = [...new Set(entryDates)].sort((a, b) => b - a);
  let tempStreak = 1;
  longestStreak = 1;

  for (let i = 1; i < uniqueDates.length; i++) {
    const prevDate = new Date(uniqueDates[i - 1]);
    const currDate = new Date(uniqueDates[i]);
    
    prevDate.setHours(0, 0, 0, 0);
    currDate.setHours(0, 0, 0, 0);
    
    const diffTime = prevDate.getTime() - currDate.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    if (diffDays === 1) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 1;
    }
  }

  // Calculate weekly progress (entries this week)
  const weekStart = new Date(today);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay()); // Sunday
  weekStart.setHours(0, 0, 0, 0);
  
  let weeklyProgress = 0;
  for (let i = 0; i < 7; i++) {
    const checkDay = new Date(weekStart);
    checkDay.setDate(checkDay.getDate() + i);
    if (entryDates.includes(checkDay.getTime())) {
      weeklyProgress++;
    }
  }

  return { currentStreak, longestStreak, weeklyProgress };
}

// GET /api/stats - Get user stats based on diary entries
export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    
    const userId = getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Get all entries for the user
    const entries = await DiaryEntry.find({ userId }).lean();
    
    const { currentStreak, longestStreak, weeklyProgress } = calculateStreaks(entries);
    
    // Calculate additional stats
    const totalEntries = entries.length;
    const totalWords = entries.reduce((sum, entry) => sum + (entry.wordCount || 0), 0);
    
    // Get last entry date
    const lastEntry = entries.length > 0 
      ? entries.sort((a, b) => new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime())[0]
      : null;
    
    return NextResponse.json({
      success: true,
      stats: {
        totalEntries,
        moodDistribution: {}, // Will be populated from actual entries
        averageMoodScore: 0, // Will be calculated from actual entries
        moodTrend: [],
        streak: {
          current: currentStreak,
          longest: longestStreak,
        },
        mostProductiveTime: '',
        tags: {},
        wordCount: {
          total: totalWords,
          average: totalEntries > 0 ? Math.round(totalWords / totalEntries) : 0,
          max: 0,
        },
        // Legacy fields for backwards compatibility
        currentStreak,
        longestStreak,
        weeklyProgress,
        weeklyTotal: 7,
        totalWords,
        lastEntryDate: lastEntry?.entryDate || null,
      },
    }, {
      headers: {
        // Cache for 1 minute on client, 5 minutes on CDN
        'Cache-Control': 'private, max-age=60, stale-while-revalidate=300',
      },
    });
    
  } catch (error) {
    console.error('GET stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
